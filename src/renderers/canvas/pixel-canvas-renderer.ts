import type { AgentStateSnapshot, PresenceState } from '../../core/contracts.js';
import type { StateBus } from '../../core/state-bus.js';
import type { StateStore } from '../../core/state-store.js';
import { stepSceneAgents, syncAgentsWithSnapshots, type SceneAgent } from './agent-motion.js';

export interface PixelDrawContext {
  fillStyle: string;
  font: string;
  clearRect(x: number, y: number, width: number, height: number): void;
  fillRect(x: number, y: number, width: number, height: number): void;
  fillText(text: string, x: number, y: number): void;
}

export interface PixelCanvasRendererOptions {
  width?: number;
  height?: number;
  tileSize?: number;
}

const STATE_COLOR: Record<PresenceState, string> = {
  typing: '#4CAF50',
  reading: '#2196F3',
  waiting: '#FFC107',
  idle: '#9E9E9E',
  error: '#F44336'
};

export class PixelCanvasRenderer {
  private readonly width: number;
  private readonly height: number;
  private readonly tileSize: number;
  private readonly context: PixelDrawContext;
  private sceneAgents = new Map<string, SceneAgent>();
  private lastRenderMs = Date.now();

  constructor(context: PixelDrawContext, options?: PixelCanvasRendererOptions) {
    this.context = context;
    this.width = options?.width ?? 960;
    this.height = options?.height ?? 540;
    this.tileSize = options?.tileSize ?? 32;
  }

  connect(bus: StateBus, store: StateStore): () => void {
    return bus.subscribe((transition) => {
      store.apply(transition);
      this.render(store.list());
    });
  }

  render(states: AgentStateSnapshot[]): void {
    const now = Date.now();
    const deltaMs = now - this.lastRenderMs;
    this.lastRenderMs = now;
    this.sceneAgents = syncAgentsWithSnapshots(this.sceneAgents, states, this.width, this.height);
    stepSceneAgents(this.sceneAgents, deltaMs);

    this.drawBackground();
    for (const agent of this.sceneAgents.values()) {
      this.drawAgentSprite(agent);
    }
  }

  private drawAgentSprite(agent: SceneAgent): void {
    const x = Math.round(agent.x);
    const y = Math.round(agent.y);
    const stepOffset = Math.round(Math.sin(agent.animPhase) * 3);

    this.context.fillStyle = STATE_COLOR[agent.state];
    this.context.fillRect(x, y, 18, 18);

    this.context.fillStyle = '#202020';
    this.context.fillRect(x + 5, y - 8, 8, 8);
    this.context.fillRect(x + 2, y + 18 + stepOffset, 5, 6);
    this.context.fillRect(x + 11, y + 18 - stepOffset, 5, 6);

    this.context.fillStyle = '#101010';
    this.context.font = '12px monospace';
    this.context.fillText(agent.actorId, x - 8, y + 34);
    this.context.fillText(agent.state, x - 8, y + 48);
  }

  private drawBackground(): void {
    this.context.clearRect(0, 0, this.width, this.height);
    this.context.fillStyle = '#F4F1EA';
    this.context.fillRect(0, 0, this.width, this.height);

    this.context.fillStyle = '#E4DECF';
    const grid = 16;
    for (let x = 0; x < this.width; x += grid) {
      this.context.fillRect(x, 0, 1, this.height);
    }
    for (let y = 0; y < this.height; y += grid) {
      this.context.fillRect(0, y, this.width, 1);
    }
  }
}
