import type { CanonicalEvent } from '../core/contracts.js';
import { parseClaudeJsonLine } from './claude-adapter.js';
import { parseCodexJsonLine } from './codex-adapter.js';
import { parseCursorJsonLine } from './cursor-adapter.js';
import { parseGeminiJsonLine } from './gemini-adapter.js';
import { toTransition } from './shared.js';

export type ObserverSource = 'codex' | 'claude' | 'cursor' | 'gemini' | 'auto';

export function parseLineBySource(source: ObserverSource, line: string): CanonicalEvent | null {
  const resolvedSource = source === 'auto' ? detectSourceFromLine(line) : source;

  try {
    if (resolvedSource === 'claude') return parseClaudeJsonLine(line);
    if (resolvedSource === 'cursor') return parseCursorJsonLine(line);
    if (resolvedSource === 'gemini') return parseGeminiJsonLine(line);
    return parseCodexJsonLine(line);
  } catch {
    return null;
  }
}

export function parseTransitionBySource(source: ObserverSource, line: string) {
  const event = parseLineBySource(source, line);
  if (!event) return null;
  return toTransition(event);
}

export function detectSourceFromLine(line: string): Exclude<ObserverSource, 'auto'> {
  try {
    const parsed = JSON.parse(line) as Record<string, unknown>;
    if ('model' in parsed || 'provider' in parsed || parsed.source === 'gemini') {
      return 'gemini';
    }
    if ('assistant' in parsed || 'agent_name' in parsed || 'event' in parsed || 'time' in parsed) {
      return 'claude';
    }
    if ('worker' in parsed || 'ts' in parsed || 'type' in parsed) {
      return 'cursor';
    }
  } catch {
    return 'codex';
  }

  return 'codex';
}
