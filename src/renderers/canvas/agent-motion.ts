import type { AgentStateSnapshot, PresenceState } from '../../core/contracts.js';

export interface Point2D {
  x: number;
  y: number;
}

export interface RectObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type ZoneName = 'workspace' | 'library' | 'queue' | 'incident' | 'lounge';

export interface SceneZone {
  name: ZoneName;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SceneAgent {
  actorId: string;
  state: PresenceState;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  waypoints: Point2D[];
  animPhase: number;
  lastUpdatedAt: string;
}

const SPEED_PX_PER_SEC: Record<PresenceState, number> = {
  typing: 88,
  reading: 64,
  waiting: 52,
  idle: 40,
  error: 110
};

export const DEFAULT_OBSTACLES: RectObstacle[] = [
  { x: 350, y: 210, width: 110, height: 110 },
  { x: 530, y: 210, width: 110, height: 110 },
  { x: 440, y: 80, width: 90, height: 60 }
];

export const DEFAULT_ZONES: SceneZone[] = [
  { name: 'workspace', x: 40, y: 330, width: 360, height: 170 },
  { name: 'library', x: 680, y: 60, width: 240, height: 180 },
  { name: 'queue', x: 350, y: 300, width: 260, height: 160 },
  { name: 'incident', x: 300, y: 40, width: 280, height: 140 },
  { name: 'lounge', x: 80, y: 200, width: 260, height: 120 }
];

export function zoneForState(state: PresenceState): ZoneName {
  if (state === 'typing') return 'workspace';
  if (state === 'reading') return 'library';
  if (state === 'waiting') return 'queue';
  if (state === 'error') return 'incident';
  return 'lounge';
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = (hash * 16777619) >>> 0;
  }
  return hash >>> 0;
}

export function targetForState(
  actorId: string,
  state: PresenceState,
  width: number,
  height: number
): { x: number; y: number } {
  const hash = hashString(actorId);
  const lane = hash % 6;
  const jitterX = ((hash >> 4) % 18) - 9;
  const jitterY = ((hash >> 9) % 12) - 6;
  const zone = zoneForState(state);

  if (zone === 'workspace') {
    return { x: 90 + lane * 110 + jitterX, y: height - 180 + jitterY };
  }
  if (zone === 'library') {
    return { x: width - 180 - lane * 22 + jitterX, y: 110 + lane * 20 + jitterY };
  }
  if (zone === 'queue') {
    return { x: width / 2 - 120 + lane * 35 + jitterX, y: height / 2 + 80 + jitterY };
  }
  if (zone === 'incident') {
    return { x: width / 2 - 140 + lane * 40 + jitterX, y: 90 + jitterY };
  }

  return { x: 120 + lane * 120 + jitterX, y: height / 2 + 20 + jitterY };
}

export function syncAgentsWithSnapshots(
  previous: Map<string, SceneAgent>,
  snapshots: AgentStateSnapshot[],
  width: number,
  height: number,
  obstacles: RectObstacle[] = DEFAULT_OBSTACLES
): Map<string, SceneAgent> {
  const next = new Map<string, SceneAgent>();

  for (const snapshot of snapshots) {
    const existing = previous.get(snapshot.actorId);
    const target = targetForState(snapshot.actorId, snapshot.state, width, height);

    if (!existing) {
      const start: Point2D = { x: width / 2, y: height / 2 };
      const waypoints = planRouteWithObstacles(start, target, obstacles, width, height);
      next.set(snapshot.actorId, {
        actorId: snapshot.actorId,
        state: snapshot.state,
        x: start.x,
        y: start.y,
        targetX: target.x,
        targetY: target.y,
        waypoints,
        animPhase: 0,
        lastUpdatedAt: snapshot.updatedAt
      });
      continue;
    }

    const targetChanged = Math.abs(existing.targetX - target.x) > 0.1 || Math.abs(existing.targetY - target.y) > 0.1;
    const stateChanged = existing.state !== snapshot.state;
    const nextWaypoints = targetChanged || stateChanged
      ? planRouteWithObstacles({ x: existing.x, y: existing.y }, target, obstacles, width, height)
      : existing.waypoints;

    next.set(snapshot.actorId, {
      ...existing,
      state: snapshot.state,
      targetX: target.x,
      targetY: target.y,
      waypoints: nextWaypoints,
      lastUpdatedAt: snapshot.updatedAt
    });
  }

  return next;
}

export function stepSceneAgents(agents: Map<string, SceneAgent>, deltaMs: number): void {
  const dt = Math.max(0, deltaMs) / 1000;
  for (const agent of agents.values()) {
    const speed = SPEED_PX_PER_SEC[agent.state];
    const waypoint = agent.waypoints[0] ?? { x: agent.targetX, y: agent.targetY };
    const dx = waypoint.x - agent.x;
    const dy = waypoint.y - agent.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 0.001) {
      const maxStep = speed * dt;
      const factor = Math.min(1, maxStep / distance);
      agent.x += dx * factor;
      agent.y += dy * factor;
    }
    if (distance <= 1.2 && agent.waypoints.length > 0) {
      agent.waypoints.shift();
    }
    agent.animPhase += dt * (agent.state === 'idle' ? 2 : 6);
  }

  applyLocalSeparation(agents, dt);
}

function applyLocalSeparation(agents: Map<string, SceneAgent>, dt: number): void {
  const list = [...agents.values()];
  const minDistance = 28;
  const pushStrength = 70;

  for (let i = 0; i < list.length; i += 1) {
    for (let j = i + 1; j < list.length; j += 1) {
      const a = list[i];
      const b = list[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.001 || dist >= minDistance) continue;

      const overlap = minDistance - dist;
      const nx = dx / dist;
      const ny = dy / dist;
      const push = Math.min(overlap, pushStrength * dt);

      a.x -= nx * push * 0.5;
      a.y -= ny * push * 0.5;
      b.x += nx * push * 0.5;
      b.y += ny * push * 0.5;
    }
  }
}

export function planRouteWithObstacles(
  from: Point2D,
  to: Point2D,
  obstacles: RectObstacle[],
  width: number,
  height: number
): Point2D[] {
  let route: Point2D[] = [{ x: to.x, y: to.y }];
  let guard = 0;

  while (guard < 8) {
    guard += 1;
    const hit = findFirstIntersectingSegment(from, route, obstacles);
    if (!hit) break;

    const margin = 18;
    const topY = clamp(hit.obstacle.y - margin, 16, height - 16);
    const bottomY = clamp(hit.obstacle.y + hit.obstacle.height + margin, 16, height - 16);

    const fromPoint = hit.segmentIndex === 0 ? from : route[hit.segmentIndex - 1];
    const toPoint = route[hit.segmentIndex];
    const topCandidates: Point2D[] = [
      { x: fromPoint.x, y: topY },
      { x: toPoint.x, y: topY }
    ];
    const bottomCandidates: Point2D[] = [
      { x: fromPoint.x, y: bottomY },
      { x: toPoint.x, y: bottomY }
    ];

    const topRoute = insertWaypoints(route, hit.segmentIndex, topCandidates);
    const bottomRoute = insertWaypoints(route, hit.segmentIndex, bottomCandidates);

    const topValid = !polylineIntersectsObstacle(from, topRoute, hit.obstacle);
    const bottomValid = !polylineIntersectsObstacle(from, bottomRoute, hit.obstacle);

    if (topValid && bottomValid) {
      route = polylineLength(from, topRoute) <= polylineLength(from, bottomRoute) ? topRoute : bottomRoute;
      continue;
    }
    if (topValid) {
      route = topRoute;
      continue;
    }
    if (bottomValid) {
      route = bottomRoute;
      continue;
    }

    const sideMargin = 22;
    const leftX = clamp(hit.obstacle.x - sideMargin, 16, width - 16);
    const rightX = clamp(hit.obstacle.x + hit.obstacle.width + sideMargin, 16, width - 16);
    const leftRoute = insertWaypoints(route, hit.segmentIndex, [
      { x: leftX, y: fromPoint.y },
      { x: leftX, y: toPoint.y }
    ]);
    const rightRoute = insertWaypoints(route, hit.segmentIndex, [
      { x: rightX, y: fromPoint.y },
      { x: rightX, y: toPoint.y }
    ]);
    route = polylineLength(from, leftRoute) <= polylineLength(from, rightRoute) ? leftRoute : rightRoute;
  }

  return route;
}

function insertWaypoints(route: Point2D[], atSegment: number, additions: Point2D[]): Point2D[] {
  const before = route.slice(0, atSegment);
  const after = route.slice(atSegment);
  return [...before, ...additions, ...after];
}

function findFirstIntersectingSegment(
  from: Point2D,
  route: Point2D[],
  obstacles: RectObstacle[]
): { segmentIndex: number; obstacle: RectObstacle } | null {
  for (let i = 0; i < route.length; i += 1) {
    const p1 = i === 0 ? from : route[i - 1];
    const p2 = route[i];
    for (const obstacle of obstacles) {
      if (segmentIntersectsRect(p1, p2, obstacle)) {
        return { segmentIndex: i, obstacle };
      }
    }
  }
  return null;
}

function polylineLength(from: Point2D, route: Point2D[]): number {
  let length = 0;
  let prev = from;
  for (const point of route) {
    length += Math.hypot(point.x - prev.x, point.y - prev.y);
    prev = point;
  }
  return length;
}

function polylineIntersectsObstacle(from: Point2D, route: Point2D[], obstacle: RectObstacle): boolean {
  let prev = from;
  for (const point of route) {
    if (segmentIntersectsRect(prev, point, obstacle)) return true;
    prev = point;
  }
  return false;
}

function segmentIntersectsRect(a: Point2D, b: Point2D, rect: RectObstacle): boolean {
  if (pointInRect(a, rect) || pointInRect(b, rect)) return true;

  const corners: Point2D[] = [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x + rect.width, y: rect.y + rect.height },
    { x: rect.x, y: rect.y + rect.height }
  ];
  for (let i = 0; i < corners.length; i += 1) {
    const c1 = corners[i];
    const c2 = corners[(i + 1) % corners.length];
    if (segmentsIntersect(a, b, c1, c2)) return true;
  }
  return false;
}

function pointInRect(p: Point2D, rect: RectObstacle): boolean {
  return p.x >= rect.x && p.x <= rect.x + rect.width && p.y >= rect.y && p.y <= rect.y + rect.height;
}

function segmentsIntersect(a: Point2D, b: Point2D, c: Point2D, d: Point2D): boolean {
  const o1 = orientation(a, b, c);
  const o2 = orientation(a, b, d);
  const o3 = orientation(c, d, a);
  const o4 = orientation(c, d, b);

  if (o1 !== o2 && o3 !== o4) return true;
  return false;
}

function orientation(p: Point2D, q: Point2D, r: Point2D): number {
  const val = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
  if (Math.abs(val) < 1e-8) return 0;
  return val > 0 ? 1 : 2;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
