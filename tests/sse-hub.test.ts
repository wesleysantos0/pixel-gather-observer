import { describe, expect, it } from 'vitest';
import { SseHub } from '../src/web/sse-hub.js';

describe('SseHub', () => {
  it('broadcasts transition events to all clients', () => {
    const hub = new SseHub();
    const c1: string[] = [];
    const c2: string[] = [];

    hub.addClient({ write: (chunk) => c1.push(chunk) });
    hub.addClient({ write: (chunk) => c2.push(chunk) });
    hub.broadcastTransition({
      actorId: 'dex',
      nextState: 'typing',
      reason: 'tool_call',
      at: '2026-03-24T16:00:00.000Z'
    });

    expect(c1[0]).toContain('event: transition');
    expect(c1[0]).toContain('"actorId":"dex"');
    expect(c2[0]).toContain('"nextState":"typing"');
  });
});
