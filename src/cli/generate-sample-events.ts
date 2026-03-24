import { appendFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

type SampleSource = 'codex' | 'claude' | 'cursor' | 'gemini' | 'auto-mixed';

function getArgValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

export function generateSampleLine(source: Exclude<SampleSource, 'auto-mixed'>, index: number, at: string): string {
  if (source === 'claude') {
    return JSON.stringify({
      assistant: `claude-${index % 3}`,
      event: index % 2 === 0 ? 'file_read' : 'tool_call',
      time: at,
      payload: { i: index }
    });
  }

  if (source === 'cursor') {
    return JSON.stringify({
      worker: `cursor-${index % 3}`,
      type: index % 2 === 0 ? 'waiting_approval' : 'error',
      ts: at,
      payload: { i: index }
    });
  }

  if (source === 'gemini') {
    return JSON.stringify({
      model: `gemini-cli-${index % 3}`,
      event: index % 2 === 0 ? 'tool_call' : 'file_read',
      time: at,
      payload: { i: index }
    });
  }

  return JSON.stringify({
    actorId: `codex-${index % 3}`,
    kind: index % 2 === 0 ? 'tool_call' : 'file_read',
    timestamp: at,
    payload: { i: index }
  });
}

export function generateSampleLines(source: SampleSource, count: number): string[] {
  const lines: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const at = new Date(Date.now() + i * 1000).toISOString();
    if (source === 'auto-mixed') {
      const pick = i % 3 === 0 ? 'codex' : i % 3 === 1 ? 'claude' : 'cursor';
      lines.push(generateSampleLine(pick, i, at));
      continue;
    }
    lines.push(generateSampleLine(source, i, at));
  }
  return lines;
}

async function main(): Promise<void> {
  const source = (getArgValue('--source') ?? 'auto-mixed') as SampleSource;
  const outFile = getArgValue('--out') ?? './sample-events.jsonl';
  const count = Number(getArgValue('--count') ?? '30');
  const append = (getArgValue('--append') ?? 'false').toLowerCase() === 'true';

  if (!['codex', 'claude', 'cursor', 'gemini', 'auto-mixed'].includes(source)) {
    console.error('Invalid --source. Use codex|claude|cursor|gemini|auto-mixed');
    process.exitCode = 1;
    return;
  }

  const lines = generateSampleLines(source, Math.max(1, count));
  const payload = `${lines.join('\n')}\n`;

  if (append) {
    await appendFile(outFile, payload, 'utf8');
  } else {
    await writeFile(outFile, payload, 'utf8');
  }

  console.log(`Generated ${lines.length} events (${source}) -> ${outFile}`);
}

const isDirectExecution = process.argv[1]
  ? import.meta.url === pathToFileURL(process.argv[1]).href
  : false;

if (isDirectExecution) {
  void main();
}
