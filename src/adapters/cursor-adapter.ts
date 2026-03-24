import type { CanonicalEvent } from '../core/contracts.js';
export { toTransition } from './shared.js';

export function parseCursorJsonLine(line: string): CanonicalEvent | null {
  const raw = line.trim();
  if (!raw) return null;

  const parsed = JSON.parse(raw) as Record<string, unknown>;
  const actorId = String(parsed.actorId ?? parsed.agent ?? parsed.worker ?? 'cursor');
  const kind = String(parsed.kind ?? parsed.type ?? parsed.event ?? 'idle');
  const timestamp = String(parsed.timestamp ?? parsed.ts ?? new Date().toISOString());
  const payload = (parsed.payload as Record<string, unknown>) ?? {};

  return {
    source: 'cursor',
    actorId,
    kind,
    timestamp,
    payload
  };
}
