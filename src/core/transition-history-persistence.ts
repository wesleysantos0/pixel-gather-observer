import { appendFile, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises';
import type { AgentStateTransition } from './contracts.js';

export interface TransitionHistoryPersistenceOptions {
  filePath: string;
  maxBytes?: number;
}

export class TransitionHistoryPersistence {
  private readonly filePath: string;
  private readonly rotatedFilePath: string;
  private readonly maxBytes: number;

  constructor(options: TransitionHistoryPersistenceOptions) {
    this.filePath = options.filePath;
    this.rotatedFilePath = `${options.filePath}.1`;
    this.maxBytes = options.maxBytes ?? 1_000_000;
  }

  async load(): Promise<AgentStateTransition[]> {
    try {
      const content = await readFile(this.filePath, 'utf8');
      const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
      const transitions: AgentStateTransition[] = [];

      for (const line of lines) {
        try {
          const parsed = JSON.parse(line) as AgentStateTransition;
          transitions.push(parsed);
        } catch {
          // Ignore malformed persisted lines.
        }
      }

      return transitions;
    } catch {
      return [];
    }
  }

  async append(transition: AgentStateTransition): Promise<void> {
    await this.ensureRotatedIfNeeded();
    await appendFile(this.filePath, `${JSON.stringify(transition)}\n`, 'utf8');
  }

  private async ensureRotatedIfNeeded(): Promise<void> {
    try {
      const info = await stat(this.filePath);
      if (info.size < this.maxBytes) return;

      await unlink(this.rotatedFilePath).catch(() => undefined);
      await rename(this.filePath, this.rotatedFilePath);
      await writeFile(this.filePath, '', 'utf8');
    } catch {
      await writeFile(this.filePath, '', 'utf8').catch(() => undefined);
    }
  }
}
