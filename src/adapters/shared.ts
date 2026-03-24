import type { AgentStateTransition, CanonicalEvent, PresenceState } from '../core/contracts.js';

const KIND_TO_STATE: Record<string, PresenceState> = {
  tool_call: 'typing',
  shell_command: 'typing',
  file_read: 'reading',
  waiting_approval: 'waiting',
  waiting_input: 'waiting',
  idle: 'idle',
  error: 'error'
};

export function toTransition(event: CanonicalEvent): AgentStateTransition {
  return {
    actorId: event.actorId,
    nextState: KIND_TO_STATE[event.kind] ?? 'idle',
    reason: event.kind,
    at: event.timestamp
  };
}
