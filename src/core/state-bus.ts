import type { AgentStateTransition } from './contracts.js';

export type TransitionListener = (transition: AgentStateTransition) => void;

export class StateBus {
  private readonly listeners = new Set<TransitionListener>();

  subscribe(listener: TransitionListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  publish(transition: AgentStateTransition): void {
    for (const listener of this.listeners) {
      listener(transition);
    }
  }
}
