import { describe, expect, it } from 'vitest';
import { parseCodexJsonLine, toTransition } from '../src/adapters/codex-adapter.js';

describe('codex adapter', () => {
  it('parses jsonl and maps to state transition', () => {
    const event = parseCodexJsonLine(
      '{"actorId":"dex","kind":"tool_call","timestamp":"2026-03-24T14:00:00.000Z","payload":{"cmd":"rg"}}'
    );

    expect(event).not.toBeNull();
    const transition = toTransition(event!);
    expect(transition.nextState).toBe('typing');
    expect(transition.actorId).toBe('dex');
  });
});
