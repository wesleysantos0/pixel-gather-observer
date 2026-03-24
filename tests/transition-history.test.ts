import { describe, expect, it } from 'vitest';
import { TransitionHistory } from '../src/core/transition-history.js';

describe('TransitionHistory', () => {
  it('keeps only the latest N transitions', () => {
    const history = new TransitionHistory(2);
    history.push({
      actorId: 'a1',
      nextState: 'typing',
      reason: 'tool_call',
      at: '2026-03-24T16:50:00.000Z'
    });
    history.push({
      actorId: 'a2',
      nextState: 'reading',
      reason: 'file_read',
      at: '2026-03-24T16:50:01.000Z'
    });
    history.push({
      actorId: 'a3',
      nextState: 'waiting',
      reason: 'waiting_approval',
      at: '2026-03-24T16:50:02.000Z'
    });

    const items = history.list();
    expect(items.length).toBe(2);
    expect(items[0].actorId).toBe('a2');
    expect(items[1].actorId).toBe('a3');
  });
});
