import { describe, expect, it } from 'vitest';
import { renderStatePanelHtml } from '../src/renderers/web/state-panel-renderer.js';

describe('renderStatePanelHtml', () => {
  it('renders table rows from snapshots', () => {
    const html = renderStatePanelHtml([
      {
        actorId: 'dex',
        state: 'typing',
        reason: 'tool_call',
        updatedAt: '2026-03-24T15:30:00.000Z'
      }
    ]);

    expect(html).toContain('<table>');
    expect(html).toContain('<td>dex</td>');
    expect(html).toContain('<td>typing</td>');
  });

  it('escapes html entities', () => {
    const html = renderStatePanelHtml([
      {
        actorId: '<script>',
        state: 'idle',
        reason: 'ok',
        updatedAt: '2026-03-24T15:31:00.000Z'
      }
    ]);

    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });
});
