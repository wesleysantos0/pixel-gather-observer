import { describe, expect, it } from 'vitest';
import {
  planRouteWithObstacles,
  stepSceneAgents,
  syncAgentsWithSnapshots,
  targetForState,
  zoneForState
} from '../src/renderers/canvas/agent-motion.js';

describe('agent motion', () => {
  it('generates deterministic targets by actor and state', () => {
    const t1 = targetForState('dex', 'typing', 960, 540);
    const t2 = targetForState('dex', 'typing', 960, 540);
    expect(t1).toEqual(t2);
  });

  it('moves agents toward target over time', () => {
    const map = syncAgentsWithSnapshots(
      new Map(),
      [{ actorId: 'atlas', state: 'reading', reason: 'file_read', updatedAt: '2026-03-24T18:00:00.000Z' }],
      960,
      540
    );

    const before = map.get('atlas');
    expect(before).toBeDefined();
    const xBefore = before!.x;
    const yBefore = before!.y;

    stepSceneAgents(map, 500);
    const after = map.get('atlas');
    expect(after).toBeDefined();
    expect(after!.x !== xBefore || after!.y !== yBefore).toBe(true);
  });

  it('creates detour waypoints when direct path intersects obstacle', () => {
    const route = planRouteWithObstacles(
      { x: 100, y: 100 },
      { x: 320, y: 100 },
      [{ x: 180, y: 70, width: 60, height: 60 }],
      960,
      540
    );

    expect(route.length).toBeGreaterThan(1);
    expect(route[route.length - 1]).toEqual({ x: 320, y: 100 });
  });

  it('maps presence states to semantic zones', () => {
    expect(zoneForState('typing')).toBe('workspace');
    expect(zoneForState('reading')).toBe('library');
    expect(zoneForState('waiting')).toBe('queue');
    expect(zoneForState('error')).toBe('incident');
    expect(zoneForState('idle')).toBe('lounge');
  });

  it('applies local separation to avoid overlap', () => {
    const map = syncAgentsWithSnapshots(
      new Map(),
      [
        { actorId: 'a1', state: 'idle', reason: 'idle', updatedAt: '2026-03-24T19:00:00.000Z' },
        { actorId: 'a2', state: 'idle', reason: 'idle', updatedAt: '2026-03-24T19:00:00.000Z' }
      ],
      200,
      200,
      []
    );

    // Force artificial overlap.
    map.get('a1')!.x = 100;
    map.get('a1')!.y = 100;
    map.get('a2')!.x = 102;
    map.get('a2')!.y = 100;

    stepSceneAgents(map, 100);

    const a1 = map.get('a1')!;
    const a2 = map.get('a2')!;
    expect(Math.hypot(a2.x - a1.x, a2.y - a1.y)).toBeGreaterThan(2);
  });
});
