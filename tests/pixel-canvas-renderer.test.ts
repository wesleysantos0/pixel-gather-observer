import { describe, expect, it } from 'vitest';
import { StateBus } from '../src/core/state-bus.js';
import { StateStore } from '../src/core/state-store.js';
import { PixelCanvasRenderer, type PixelDrawContext } from '../src/renderers/canvas/pixel-canvas-renderer.js';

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

describe('PixelCanvasRenderer', () => {
  it('renders avatars with state labels', () => {
    const context = new FakeDrawContext();
    const renderer = new PixelCanvasRenderer(context, { width: 300, height: 180, tileSize: 24 });

    renderer.render([
      { actorId: 'dex', state: 'typing', reason: 'tool_call', updatedAt: '2026-03-24T15:00:00.000Z' }
    ]);

    const avatarCall = context.calls.find((call) => call.includes('fillRect:#4CAF50'));
    const labelCall = context.calls.find((call) => call.includes('fillText:#101010:dex'));

    expect(avatarCall).toBeDefined();
    expect(labelCall).toBeDefined();
  });

  it('updates rendering when receiving transitions from StateBus', () => {
    const context = new FakeDrawContext();
    const renderer = new PixelCanvasRenderer(context);
    const bus = new StateBus();
    const store = new StateStore();

    const disconnect = renderer.connect(bus, store);
    bus.publish({
      actorId: 'atlas',
      nextState: 'reading',
      reason: 'file_read',
      at: '2026-03-24T15:02:00.000Z'
    });
    disconnect();

    const state = store.get('atlas');
    expect(state?.state).toBe('reading');
    expect(context.calls.some((call) => call.includes('fillRect:#2196F3'))).toBe(true);
  });
});
