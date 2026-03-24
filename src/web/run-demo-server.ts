import { createDemoServer } from './demo-server.js';
import type { ObserverSource } from '../adapters/source-parser.js';

function getArgValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

async function main(): Promise<void> {
  const filePath = getArgValue('--file');
  const pollMs = Number(getArgValue('--poll-ms') ?? '500');
  const port = Number(getArgValue('--port') ?? '4173');
  const host = getArgValue('--host') ?? '127.0.0.1';
  const corsOrigin = getArgValue('--cors-origin') ?? '*';
  const source = (getArgValue('--source') ?? 'auto') as ObserverSource;
  const historyFilePath = getArgValue('--history-file');
  const historyMaxBytes = Number(getArgValue('--history-max-bytes') ?? '1000000');
  const authToken = getArgValue('--auth-token');

  if (!filePath) {
    console.error(
      'Usage: npm run observe:web -- --file <path> [--source auto|codex|claude|cursor|gemini] [--history-file ./.pgo-history.jsonl] [--history-max-bytes 1000000] [--auth-token secret] [--host 127.0.0.1] [--cors-origin *] [--port 4173] [--poll-ms 500]'
    );
    process.exitCode = 1;
    return;
  }

  const runtime = createDemoServer({
    filePath,
    source,
    host,
    corsOrigin,
    port,
    pollMs,
    historyFilePath,
    historyMaxBytes,
    authToken
  });
  const activePort = await runtime.start();
  console.log(`Pixel-Gather demo (${source}) running at http://localhost:${activePort}`);
}

void main();
