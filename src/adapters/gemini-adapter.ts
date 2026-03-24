import type { CanonicalEvent } from '../core/contracts.js';
export { toTransition } from './shared.js';

export function parseGeminiJsonLine(line: string): CanonicalEvent | null {
  const raw = line.trim();
  if (!raw) return null;

  const parsed = JSON.parse(raw) as Record<string, unknown>;
  const actorId = String(parsed.actorId ?? parsed.agent ?? parsed.model ?? parsed.assistant ?? 'gemini');
  const kind = String(parsed.kind ?? parsed.event ?? parsed.action ?? parsed.type ?? 'idle');
  const timestamp = String(parsed.timestamp ?? parsed.time ?? parsed.ts ?? new Date().toISOString());
  const payload = (parsed.payload as Record<string, unknown>) ?? {};

  return {
    source: 'gemini',
    actorId,
    kind,
    timestamp,
    payload
  };
}
