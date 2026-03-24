import { describe, expect, it } from 'vitest';
import { parseClaudeJsonLine, toTransition } from '../src/adapters/claude-adapter.js';

describe('claude adapter', () => {
  it('parses jsonl and maps to transition', () => {
    const event = parseClaudeJsonLine(
      '{"assistant":"morgan","event":"file_read","time":"2026-03-24T16:20:00.000Z","payload":{"path":"docs/prd.md"}}'
    );

    expect(event).not.toBeNull();
    const transition = toTransition(event!);
    expect(transition.actorId).toBe('morgan');
    expect(transition.nextState).toBe('reading');
  });
});
