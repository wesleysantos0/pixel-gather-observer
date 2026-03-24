import type { CanonicalEvent } from '../core/contracts.js';
export { toTransition } from './shared.js';

export function parseClaudeJsonLine(line: string): CanonicalEvent | null {
  const raw = line.trim();
  if (!raw) return null;

  const parsed = JSON.parse(raw) as Record<string, unknown>;
  const actorId = String(parsed.actorId ?? parsed.assistant ?? parsed.agent_name ?? 'claude');
  const kind = String(parsed.kind ?? parsed.event ?? parsed.action ?? 'idle');
  const timestamp = String(parsed.timestamp ?? parsed.time ?? new Date().toISOString());
  const payload = (parsed.payload as Record<string, unknown>) ?? {};

  return {
    source: 'claude',
    actorId,
    kind,
    timestamp,
    payload
  };
}
