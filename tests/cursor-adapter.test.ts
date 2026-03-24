import { describe, expect, it } from 'vitest';
import { parseCursorJsonLine, toTransition } from '../src/adapters/cursor-adapter.js';

describe('cursor adapter', () => {
  it('parses jsonl and maps to transition', () => {
    const event = parseCursorJsonLine(
      '{"worker":"aria","type":"waiting_approval","ts":"2026-03-24T16:22:00.000Z","payload":{"request":"write"}}'
    );

    expect(event).not.toBeNull();
    const transition = toTransition(event!);
    expect(transition.actorId).toBe('aria');
    expect(transition.nextState).toBe('waiting');
  });
});
