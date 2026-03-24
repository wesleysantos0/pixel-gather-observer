import { appendFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { createDemoServer } from '../web/demo-server.js';

export async function runSmokeTest(): Promise<void> {
  const dir = await mkdtemp(join(tmpdir(), 'pgo-smoke-'));
  const file = join(dir, 'events.jsonl');
  const historyFile = join(dir, 'history.jsonl');
  const token = 'smoke-secret';
  await writeFile(file, '', 'utf8');

  const runtime = createDemoServer({
    filePath: file,
    source: 'auto',
    authToken: token,
    historyFilePath: historyFile,
    port: 0,
    pollMs: 50
  });
  const port = await runtime.start();

  await appendFile(
    file,
    '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T19:30:00.000Z","payload":{}}\n',
    'utf8'
  );
  await new Promise((resolve) => setTimeout(resolve, 150));

  const headers = { 'x-pgo-token': token };
  const health = await fetch(`http://127.0.0.1:${port}/health`).then((r) => r.json());
  const state = await fetch(`http://127.0.0.1:${port}/state`, { headers }).then((r) => r.json());
  const metrics = await fetch(`http://127.0.0.1:${port}/metrics`, { headers }).then((r) => r.json());
  const session = await fetch(`http://127.0.0.1:${port}/session/export`, { headers }).then((r) => r.json());

  if (!health.ok) throw new Error('health check failed');
  if (!Array.isArray(state.actors) || state.actors.length < 1) throw new Error('state check failed');
  if (typeof metrics.eventsTotal !== 'number') throw new Error('metrics check failed');
  if (!Array.isArray(session.history)) throw new Error('session export check failed');

  await runtime.stop();
  await rm(dir, { recursive: true, force: true });
}

async function main(): Promise<void> {
  await runSmokeTest();
  console.log('SMOKE_OK');
}

const isDirectExecution = process.argv[1]
  ? import.meta.url === pathToFileURL(process.argv[1]).href
  : false;

if (isDirectExecution) {
  void main();
}
