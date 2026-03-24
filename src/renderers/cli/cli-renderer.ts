import type { AgentStateSnapshot } from '../../core/contracts.js';

export function renderStateTable(states: AgentStateSnapshot[]): string {
  const header = 'actorId\tstate\treason\tupdatedAt';
  const lines = states.map((state) =>
    [state.actorId, state.state, state.reason, state.updatedAt].join('\t')
  );
  return [header, ...lines].join('\n');
}
