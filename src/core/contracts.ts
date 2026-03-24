export type PresenceState = 'typing' | 'reading' | 'waiting' | 'idle' | 'error';

export interface CanonicalEvent {
  source: string;
  actorId: string;
  timestamp: string;
  kind: string;
  payload: Record<string, unknown>;
}

export interface AgentStateTransition {
  actorId: string;
  nextState: PresenceState;
  reason: string;
  at: string;
}

export interface AgentStateSnapshot {
  actorId: string;
  state: PresenceState;
  reason: string;
  updatedAt: string;
}
