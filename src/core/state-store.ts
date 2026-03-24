import type { AgentStateSnapshot, AgentStateTransition } from './contracts.js';

export class StateStore {
  private readonly byActor = new Map<string, AgentStateSnapshot>();

  apply(transition: AgentStateTransition): AgentStateSnapshot {
    const next: AgentStateSnapshot = {
      actorId: transition.actorId,
      state: transition.nextState,
      reason: transition.reason,
      updatedAt: transition.at
    };

    this.byActor.set(transition.actorId, next);
    return next;
  }

  get(actorId: string): AgentStateSnapshot | undefined {
    return this.byActor.get(actorId);
  }

  list(): AgentStateSnapshot[] {
    return Array.from(this.byActor.values());
  }
}
