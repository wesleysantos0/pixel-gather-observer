import { appendFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { get } from 'node:http';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import { createDemoServer } from '../src/web/demo-server.js';

describe('demo-server', () => {
  it('serves health and state endpoints and reflects ingested lines', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, port: 0, pollMs: 50 });
    const port = await runtime.start();

    const health = await fetch(`http://127.0.0.1:${port}/health`).then((r) => r.json());
    expect(health.ok).toBe(true);

    await appendFile(
      file,
      '{"actorId":"atlas","kind":"file_read","timestamp":"2026-03-24T16:10:00.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 120));

    const state = await fetch(`http://127.0.0.1:${port}/state`).then((r) => r.json());
    expect(state.actors.length).toBe(1);
    expect(state.actors[0].actorId).toBe('atlas');
    expect(state.actors[0].state).toBe('reading');
    const history = await fetch(`http://127.0.0.1:${port}/history`).then((r) => r.json());
    expect(history.transitions.length).toBe(1);
    expect(history.transitions[0].actorId).toBe('atlas');
    const metrics = await fetch(`http://127.0.0.1:${port}/metrics`).then((r) => r.json());
    expect(metrics.eventsTotal).toBe(1);
    expect(metrics.parseErrorsTotal).toBe(0);
    expect(metrics.avgProcessingMs).toBeGreaterThanOrEqual(0);

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('supports claude source parsing in live ingestion', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-claude.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'claude', port: 0, pollMs: 50 });
    const port = await runtime.start();

    await appendFile(
      file,
      '{"assistant":"morgan","event":"file_read","time":"2026-03-24T16:30:00.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 120));

    const state = await fetch(`http://127.0.0.1:${port}/state`).then((r) => r.json());
    expect(state.actors.length).toBe(1);
    expect(state.actors[0].actorId).toBe('morgan');
    expect(state.actors[0].state).toBe('reading');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('supports gemini source parsing in live ingestion', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-gemini.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'gemini', port: 0, pollMs: 50 });
    const port = await runtime.start();

    await appendFile(
      file,
      '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T18:20:00.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 120));

    const state = await fetch(`http://127.0.0.1:${port}/state`).then((r) => r.json());
    expect(state.actors.length).toBe(1);
    expect(state.actors[0].actorId).toBe('gemini-cli');
    expect(state.actors[0].state).toBe('typing');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('supports auto source detection with mixed log lines', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-mixed.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'auto', port: 0, pollMs: 50 });
    const port = await runtime.start();

    await appendFile(
      file,
      '{"assistant":"atlas","event":"file_read","time":"2026-03-24T16:40:00.000Z","payload":{}}\n',
      'utf8'
    );
    await appendFile(
      file,
      '{"worker":"aria","type":"waiting_approval","ts":"2026-03-24T16:40:01.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 160));

    const state = await fetch(`http://127.0.0.1:${port}/state`).then((r) => r.json());
    expect(state.actors.length).toBe(2);

    const atlas = state.actors.find((actor: { actorId: string }) => actor.actorId === 'atlas');
    const aria = state.actors.find((actor: { actorId: string }) => actor.actorId === 'aria');

    expect(atlas?.state).toBe('reading');
    expect(aria?.state).toBe('waiting');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('enforces history limit on /history endpoint', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-history.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'codex', historyLimit: 2, port: 0, pollMs: 50 });
    const port = await runtime.start();

    await appendFile(
      file,
      '{"actorId":"a1","kind":"tool_call","timestamp":"2026-03-24T16:55:00.000Z","payload":{}}\n',
      'utf8'
    );
    await appendFile(
      file,
      '{"actorId":"a2","kind":"file_read","timestamp":"2026-03-24T16:55:01.000Z","payload":{}}\n',
      'utf8'
    );
    await appendFile(
      file,
      '{"actorId":"a3","kind":"waiting_approval","timestamp":"2026-03-24T16:55:02.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 180));

    const history = await fetch(`http://127.0.0.1:${port}/history`).then((r) => r.json());
    expect(history.transitions.length).toBe(2);
    expect(history.transitions[0].actorId).toBe('a2');
    expect(history.transitions[1].actorId).toBe('a3');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('loads persisted history across server restarts', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-persist.jsonl');
    const historyFile = join(dir, 'persisted-history.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime1 = createDemoServer({
      filePath: file,
      source: 'codex',
      historyFilePath: historyFile,
      port: 0,
      pollMs: 50
    });
    const port1 = await runtime1.start();
    await appendFile(
      file,
      '{"actorId":"a9","kind":"tool_call","timestamp":"2026-03-24T17:20:00.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 120));

    const history1 = await fetch(`http://127.0.0.1:${port1}/history`).then((r) => r.json());
    expect(history1.transitions.length).toBe(1);
    await runtime1.stop();

    const runtime2 = createDemoServer({
      filePath: file,
      source: 'codex',
      historyFilePath: historyFile,
      port: 0,
      pollMs: 50
    });
    const port2 = await runtime2.start();
    const history2 = await fetch(`http://127.0.0.1:${port2}/history`).then((r) => r.json());
    expect(history2.transitions.length).toBeGreaterThanOrEqual(1);
    expect(history2.transitions.some((t: { actorId: string }) => t.actorId === 'a9')).toBe(true);

    await runtime2.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('reports parse errors in metrics', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-metrics.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'auto', port: 0, pollMs: 50 });
    const port = await runtime.start();

    await appendFile(
      file,
      '{"actorId":"ok1","kind":"tool_call","timestamp":"2026-03-24T17:40:00.000Z","payload":{}}\n',
      'utf8'
    );
    await appendFile(file, 'NOT-JSON\n', 'utf8');
    await new Promise((resolve) => setTimeout(resolve, 180));

    const metrics = await fetch(`http://127.0.0.1:${port}/metrics`).then((r) => r.json());
    expect(metrics.eventsTotal).toBeGreaterThanOrEqual(1);
    expect(metrics.parseErrorsTotal).toBeGreaterThanOrEqual(1);

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('streams metrics over /metrics/live', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-metrics-live.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({ filePath: file, source: 'codex', port: 0, pollMs: 50 });
    const port = await runtime.start();

    const sseData = await new Promise<string>((resolve, reject) => {
      const req = get(`http://127.0.0.1:${port}/metrics/live`, (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += String(chunk);
          if (data.includes('event: metrics')) {
            req.destroy();
            resolve(data);
          }
        });
        res.on('error', reject);
      });
      req.on('error', reject);
      setTimeout(() => {
        req.destroy();
        reject(new Error('timeout waiting metrics stream'));
      }, 2000);
    });

    expect(sseData).toContain('event: metrics');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('protects sensitive endpoints when auth token is configured', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-auth.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({
      filePath: file,
      source: 'codex',
      authToken: 'secret-token',
      port: 0,
      pollMs: 50
    });
    const port = await runtime.start();

    const unauthorized = await fetch(`http://127.0.0.1:${port}/state`);
    expect(unauthorized.status).toBe(401);

    const authorizedByHeader = await fetch(`http://127.0.0.1:${port}/state`, {
      headers: { 'x-pgo-token': 'secret-token' }
    });
    expect(authorizedByHeader.status).toBe(200);

    const authorizedByQuery = await fetch(`http://127.0.0.1:${port}/metrics?token=secret-token`);
    expect(authorizedByQuery.status).toBe(200);

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('applies CORS headers and supports OPTIONS preflight', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-cors.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({
      filePath: file,
      source: 'codex',
      corsOrigin: 'https://example.com',
      port: 0,
      pollMs: 50
    });
    const port = await runtime.start();

    const metricsResponse = await fetch(`http://127.0.0.1:${port}/metrics`);
    expect(metricsResponse.headers.get('access-control-allow-origin')).toBe('https://example.com');

    const preflight = await fetch(`http://127.0.0.1:${port}/metrics`, { method: 'OPTIONS' });
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get('access-control-allow-methods')).toContain('GET');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });

  it('exports session snapshot from /session/export', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-demo-'));
    const file = join(dir, 'events-export.jsonl');
    await writeFile(file, '', 'utf8');

    const runtime = createDemoServer({
      filePath: file,
      source: 'gemini',
      authToken: 'secret-token',
      port: 0,
      pollMs: 50
    });
    const port = await runtime.start();
    await appendFile(
      file,
      '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T19:10:00.000Z","payload":{}}\n',
      'utf8'
    );
    await new Promise((resolve) => setTimeout(resolve, 150));

    const exported = await fetch(`http://127.0.0.1:${port}/session/export?token=secret-token`).then((r) => r.json());
    expect(exported.source).toBe('gemini');
    expect(Array.isArray(exported.state)).toBe(true);
    expect(Array.isArray(exported.history)).toBe(true);
    expect(typeof exported.metrics.eventsTotal).toBe('number');

    await runtime.stop();
    await rm(dir, { recursive: true, force: true });
  });
});
