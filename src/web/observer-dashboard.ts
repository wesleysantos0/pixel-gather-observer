import { parseTransitionBySource, type ObserverSource } from '../adapters/source-parser.js';
import { StateBus } from '../core/state-bus.js';
import { StateStore } from '../core/state-store.js';
import { PixelCanvasRenderer, type PixelDrawContext } from '../renderers/canvas/pixel-canvas-renderer.js';
import { renderStatePanelHtml } from '../renderers/web/state-panel-renderer.js';

export interface PanelElementLike {
  innerHTML: string;
}

export interface ObserverDashboardBindings {
  canvasContext: PixelDrawContext;
  panelElement: PanelElementLike;
}

export class ObserverDashboard {
  readonly bus: StateBus;
  readonly store: StateStore;
  readonly canvasRenderer: PixelCanvasRenderer;
  private readonly panelElement: PanelElementLike;
  private readonly disconnect: () => void;

  constructor(bindings: ObserverDashboardBindings) {
    this.bus = new StateBus();
    this.store = new StateStore();
    this.canvasRenderer = new PixelCanvasRenderer(bindings.canvasContext);
    this.panelElement = bindings.panelElement;

    this.disconnect = this.bus.subscribe((transition) => {
      this.store.apply(transition);
      const snapshot = this.store.list();
      this.canvasRenderer.render(snapshot);
      this.panelElement.innerHTML = renderStatePanelHtml(snapshot);
    });
  }

  ingestCodexJsonLine(line: string): void {
    this.ingestJsonLineBySource('codex', line);
  }

  ingestJsonLineBySource(source: ObserverSource, line: string): void {
    const transition = parseTransitionBySource(source, line);
    if (!transition) return;
    this.bus.publish(transition);
  }

  dispose(): void {
    this.disconnect();
  }
}

export function createObserverDashboard(bindings: ObserverDashboardBindings): ObserverDashboard {
  return new ObserverDashboard(bindings);
}
