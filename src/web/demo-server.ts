import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { parseTransitionBySource, type ObserverSource } from '../adapters/source-parser.js';
import { FileLogObserver } from '../core/file-log-observer.js';
import { ObserverMetrics } from '../core/observer-metrics.js';
import { StateStore } from '../core/state-store.js';
import { TransitionHistory } from '../core/transition-history.js';
import { TransitionHistoryPersistence } from '../core/transition-history-persistence.js';
import { SseHub } from './sse-hub.js';

export interface DemoServerOptions {
  filePath: string;
  source?: ObserverSource;
  historyLimit?: number;
  historyFilePath?: string;
  historyMaxBytes?: number;
  authToken?: string;
  host?: string;
  corsOrigin?: string;
  port?: number;
  pollMs?: number;
  staticDir?: string;
}

export interface DemoServerRuntime {
  start(): Promise<number>;
  stop(): Promise<void>;
}

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

export function createDemoServer(options: DemoServerOptions): DemoServerRuntime {
  const store = new StateStore();
  const metrics = new ObserverMetrics();
  const history = new TransitionHistory(options.historyLimit ?? 200);
  const hub = new SseHub();
  const metricsClients = new Set<ServerResponse>();
  const source = options.source ?? 'codex';
  const startedAt = new Date().toISOString();
  const authToken = options.authToken;
  const host = options.host ?? '127.0.0.1';
  const corsOrigin = options.corsOrigin ?? '*';
  const staticDir = options.staticDir ?? join(process.cwd(), 'src', 'web', 'public');
  const pollMs = options.pollMs ?? 500;
  const persistence = options.historyFilePath
    ? new TransitionHistoryPersistence({
        filePath: options.historyFilePath,
        maxBytes: options.historyMaxBytes
      })
    : null;
  let pollTimer: NodeJS.Timeout | undefined;

  const observer = new FileLogObserver({
    filePath: options.filePath,
    createIfMissing: true,
    onLine: async (line) => {
      const started = Date.now();
      const transition = parseTransitionBySource(source, line);
      if (!transition) {
        metrics.recordParseError();
        broadcastMetrics(metricsClients, metrics);
        return;
      }
      store.apply(transition);
      history.push(transition);
      if (persistence) {
        await persistence.append(transition);
      }
      hub.broadcastTransition(transition);
      metrics.recordEvent(Date.now() - started);
      broadcastMetrics(metricsClients, metrics);
    },
    onError: () => {
      metrics.recordProcessingError();
      broadcastMetrics(metricsClients, metrics);
    }
  });

  const server = createServer(async (req, res) => {
    await handleRequest(
      req,
      res,
      staticDir,
      store,
      history,
      hub,
      metrics,
      metricsClients,
      authToken,
      corsOrigin,
      source,
      startedAt
    );
  });

  return {
    async start(): Promise<number> {
      if (persistence) {
        const persistedTransitions = await persistence.load();
        for (const transition of persistedTransitions) {
          store.apply(transition);
          history.push(transition);
        }
      }

      await observer.initialize();
      await observer.poll();
      pollTimer = setInterval(async () => {
        await observer.poll();
        hub.broadcastHeartbeat();
        broadcastMetrics(metricsClients, metrics);
      }, pollMs);

      return await new Promise<number>((resolve) => {
        server.listen(options.port ?? 0, host, () => {
          const address = server.address();
          if (address && typeof address === 'object') {
            resolve(address.port);
          } else {
            resolve(options.port ?? 0);
          }
        });
      });
    },
    async stop(): Promise<void> {
      if (pollTimer) clearInterval(pollTimer);
      for (const client of metricsClients) {
        if (!client.writableEnded) {
          client.end();
        }
      }
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  };
}

async function handleRequest(
  req: IncomingMessage,
  res: ServerResponse,
  staticDir: string,
  store: StateStore,
  history: TransitionHistory,
  hub: SseHub,
  metrics: ObserverMetrics,
  metricsClients: Set<ServerResponse>,
  authToken?: string,
  corsOrigin = '*',
  source: ObserverSource = 'codex',
  startedAt = new Date().toISOString()
): Promise<void> {
  const requestUrl = new URL(req.url ?? '/', 'http://localhost');
  const path = requestUrl.pathname;
  const queryToken = requestUrl.searchParams.get('token') ?? undefined;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders(corsOrigin));
    res.end();
    return;
  }

  if (path === '/health') {
    json(res, 200, { ok: true, clients: hub.size() }, corsOrigin);
    return;
  }

  if (path === '/state') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    json(res, 200, { actors: store.list() }, corsOrigin);
    return;
  }

  if (path === '/history') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    json(res, 200, { transitions: history.list() }, corsOrigin);
    return;
  }

  if (path === '/metrics') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    json(res, 200, metrics.snapshot(), corsOrigin);
    return;
  }

  if (path === '/session/export') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    json(
      res,
      200,
      {
        exportedAt: new Date().toISOString(),
        startedAt,
        source,
        state: store.list(),
        history: history.list(),
        metrics: metrics.snapshot()
      },
      corsOrigin
    );
    return;
  }

  if (path === '/metrics/live') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      ...corsHeaders(corsOrigin)
    });
    writeSseJsonEvent(res, 'ready', { ok: true });
    writeSseJsonEvent(res, 'metrics', metrics.snapshot());
    metricsClients.add(res);
    req.on('close', () => {
      metricsClients.delete(res);
      if (!res.writableEnded) res.end();
    });
    return;
  }

  if (path === '/events') {
    if (!isAuthorized(req, queryToken, authToken)) {
      json(res, 401, { error: 'Unauthorized' }, corsOrigin);
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      ...corsHeaders(corsOrigin)
    });
    res.write('event: ready\ndata: {"ok":true}\n\n');
    const remove = hub.addClient({
      write: (chunk) => res.write(chunk),
      end: () => {
        if (!res.writableEnded) res.end();
      }
    });
    req.on('close', () => {
      remove();
    });
    return;
  }

  const safePath = path === '/' ? '/index.html' : path;
  const fullPath = join(staticDir, safePath.replace(/^\/+/, ''));
  try {
    const body = await readFile(fullPath);
    const ext = extname(fullPath);
    res.writeHead(200, {
      'Content-Type': CONTENT_TYPES[ext] ?? 'application/octet-stream',
      ...corsHeaders(corsOrigin)
    });
    res.end(body);
  } catch {
    json(res, 404, { error: 'Not Found' }, corsOrigin);
  }
}

function json(res: ServerResponse, status: number, payload: unknown, corsOrigin = '*'): void {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...corsHeaders(corsOrigin)
  });
  res.end(JSON.stringify(payload));
}

function writeSseJsonEvent(res: ServerResponse, eventName: string, payload: unknown): void {
  res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
}

function broadcastMetrics(clients: Set<ServerResponse>, metrics: ObserverMetrics): void {
  const snapshot = metrics.snapshot();
  for (const client of clients) {
    writeSseJsonEvent(client, 'metrics', snapshot);
  }
}

function isAuthorized(req: IncomingMessage, queryToken: string | undefined, authToken?: string): boolean {
  if (!authToken) return true;

  const headerToken = req.headers['x-pgo-token'];
  if (typeof headerToken === 'string' && headerToken === authToken) return true;

  const authorization = req.headers.authorization;
  if (typeof authorization === 'string') {
    const bearer = authorization.replace(/^Bearer\s+/i, '');
    if (bearer === authToken) return true;
  }

  return queryToken === authToken;
}

function corsHeaders(corsOrigin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-pgo-token',
    'Access-Control-Allow-Methods': 'GET, OPTIONS'
  };
}
