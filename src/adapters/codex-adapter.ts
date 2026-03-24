import type { CanonicalEvent } from '../core/contracts.js';
export { toTransition } from './shared.js';

export function parseCodexJsonLine(line: string): CanonicalEvent | null {
  const raw = line.trim();
  if (!raw) return null;

  const parsed = JSON.parse(raw) as Record<string, unknown>;
  const actorId = String(parsed.actorId ?? parsed.agent ?? 'unknown');
  const kind = String(parsed.kind ?? parsed.type ?? 'idle');
  const timestamp = String(parsed.timestamp ?? new Date().toISOString());
  const payload = (parsed.payload as Record<string, unknown>) ?? {};

  return {
    source: 'codex',
    actorId,
    kind,
    timestamp,
    payload
  };
}
