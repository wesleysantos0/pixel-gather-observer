import { describe, expect, it } from 'vitest';
import { StateBus } from '../src/core/state-bus.js';

describe('StateBus', () => {
  it('publishes transitions to listeners', () => {
    const bus = new StateBus();
    const received: string[] = [];

    bus.subscribe((transition) => {
      received.push(`${transition.actorId}:${transition.nextState}`);
    });

    bus.publish({
      actorId: 'dex',
      nextState: 'typing',
      reason: 'tool_call',
      at: '2026-03-24T14:30:00.000Z'
    });

    expect(received).toEqual(['dex:typing']);
  });
});
