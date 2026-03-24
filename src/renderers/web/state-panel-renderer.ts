import type { AgentStateSnapshot } from '../../core/contracts.js';

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderStatePanelHtml(states: AgentStateSnapshot[]): string {
  const header =
    '<table><thead><tr><th>Actor</th><th>State</th><th>Reason</th><th>Updated At</th></tr></thead><tbody>';
  const rows = states
    .map(
      (state) =>
        `<tr><td>${escapeHtml(state.actorId)}</td><td>${escapeHtml(state.state)}</td><td>${escapeHtml(
          state.reason
        )}</td><td>${escapeHtml(state.updatedAt)}</td></tr>`
    )
    .join('');
  return `${header}${rows}</tbody></table>`;
}
