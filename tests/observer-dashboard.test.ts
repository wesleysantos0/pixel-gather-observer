import { describe, expect, it } from 'vitest';
import { createObserverDashboard } from '../src/web/observer-dashboard.js';
import type { PixelDrawContext } from '../src/renderers/canvas/pixel-canvas-renderer.js';

class FakeDrawContext implements PixelDrawContext {
  fillStyle = '#000000';
  font = '10px monospace';
  readonly calls: string[] = [];

  clearRect(x: number, y: number, width: number, height: number): void {
    this.calls.push(`clearRect:${x},${y},${width},${height}`);
  }

  fillRect(x: number, y: number, width: number, height: number): void {
    this.calls.push(`fillRect:${this.fillStyle}:${x},${y},${width},${height}`);
  }

  fillText(text: string, x: number, y: number): void {
    this.calls.push(`fillText:${this.fillStyle}:${text}:${x},${y}`);
  }
}

describe('ObserverDashboard', () => {
  it('updates panel and canvas after ingesting codex line', () => {
    const panel = { innerHTML: '' };
    const ctx = new FakeDrawContext();
    const dashboard = createObserverDashboard({
      canvasContext: ctx,
      panelElement: panel
    });

    dashboard.ingestCodexJsonLine(
      '{"actorId":"atlas","kind":"file_read","timestamp":"2026-03-24T15:40:00.000Z","payload":{}}'
    );

    expect(panel.innerHTML).toContain('atlas');
    expect(panel.innerHTML).toContain('reading');
    expect(ctx.calls.some((call) => call.includes('fillRect:#2196F3'))).toBe(true);

    dashboard.dispose();
  });
});
