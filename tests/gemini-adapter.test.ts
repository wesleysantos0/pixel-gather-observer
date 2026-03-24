import { describe, expect, it } from 'vitest';
import { parseGeminiJsonLine, toTransition } from '../src/adapters/gemini-adapter.js';

describe('gemini adapter', () => {
  it('parses jsonl and maps to transition', () => {
    const event = parseGeminiJsonLine(
      '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T18:10:00.000Z","payload":{"cmd":"ls"}}'
    );

    expect(event).not.toBeNull();
    const transition = toTransition(event!);
    expect(transition.actorId).toBe('gemini-cli');
    expect(transition.nextState).toBe('typing');
  });
});
