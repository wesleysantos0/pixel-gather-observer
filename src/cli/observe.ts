import { setInterval } from 'node:timers';
import { parseTransitionBySource, type ObserverSource } from '../adapters/source-parser.js';
import { FileLogObserver } from '../core/file-log-observer.js';
import { StateBus } from '../core/state-bus.js';
import { StateStore } from '../core/state-store.js';
import { renderStateTable } from '../renderers/cli/cli-renderer.js';

function getArgValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

async function main(): Promise<void> {
  const filePath = getArgValue('--file');
  const intervalMs = Number(getArgValue('--interval-ms') ?? '500');
  const source = (getArgValue('--source') ?? 'auto') as ObserverSource;

  if (!filePath) {
    console.error(
      'Usage: npm run observe -- --file <path> [--source auto|codex|claude|cursor|gemini] [--interval-ms 500]'
    );
    process.exitCode = 1;
    return;
  }

  const store = new StateStore();
  const bus = new StateBus();

  bus.subscribe((transition) => {
    store.apply(transition);
    console.clear();
    console.log(renderStateTable(store.list()));
  });

  const observer = new FileLogObserver({
    filePath,
    createIfMissing: true,
    onLine: (line) => {
      const transition = parseTransitionBySource(source, line);
      if (!transition) return;
      bus.publish(transition);
    },
    onError: (error) => {
      console.error('[observer-error]', error);
    }
  });

  await observer.initialize();
  await observer.poll();
  setInterval(async () => {
    await observer.poll();
  }, intervalMs);
}

void main();
