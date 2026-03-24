import type { AgentStateTransition } from './contracts.js';

export class TransitionHistory {
  private readonly limit: number;
  private readonly items: AgentStateTransition[] = [];

  constructor(limit = 200) {
    this.limit = Math.max(1, limit);
  }

  push(transition: AgentStateTransition): void {
    this.items.push(transition);
    if (this.items.length > this.limit) {
      this.items.shift();
    }
  }

  list(): AgentStateTransition[] {
    return [...this.items];
  }

  size(): number {
    return this.items.length;
  }
}
