import type { AgentStateTransition } from '../core/contracts.js';

export interface SseClient {
  write(chunk: string): void;
  end?(): void;
}

export class SseHub {
  private readonly clients = new Set<SseClient>();

  addClient(client: SseClient): () => void {
    this.clients.add(client);
    return () => {
      this.clients.delete(client);
      client.end?.();
    };
  }

  broadcastTransition(transition: AgentStateTransition): void {
    const payload = JSON.stringify(transition);
    const chunk = `event: transition\ndata: ${payload}\n\n`;
    for (const client of this.clients) {
      client.write(chunk);
    }
  }

  broadcastHeartbeat(): void {
    const chunk = `event: heartbeat\ndata: {"ok":true}\n\n`;
    for (const client of this.clients) {
      client.write(chunk);
    }
  }

  size(): number {
    return this.clients.size;
  }
}
