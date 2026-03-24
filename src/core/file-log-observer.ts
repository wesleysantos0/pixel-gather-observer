import { readFile, writeFile } from 'node:fs/promises';

export interface FileLogObserverOptions {
  filePath: string;
  fromStart?: boolean;
  createIfMissing?: boolean;
  onLine: (line: string) => void | Promise<void>;
  onError?: (error: unknown) => void;
}

export class FileLogObserver {
  private readonly options: FileLogObserverOptions;
  private offset = 0;
  private carry = '';

  constructor(options: FileLogObserverOptions) {
    this.options = options;
  }

  async initialize(): Promise<void> {
    await this.ensureFileIfNeeded();

    if (this.options.fromStart) {
      this.offset = 0;
      return;
    }

    const content = await readFile(this.options.filePath, 'utf8');
    this.offset = content.length;
  }

  async poll(): Promise<void> {
    await this.ensureFileIfNeeded();
    const content = await readFile(this.options.filePath, 'utf8');
    if (content.length < this.offset) {
      this.offset = 0;
      this.carry = '';
    }

    const chunk = content.slice(this.offset);
    this.offset = content.length;
    if (!chunk) return;

    const merged = this.carry + chunk;
    const endsWithNewline = /\r?\n$/.test(merged);
    const lines = merged.split(/\r?\n/);
    this.carry = endsWithNewline ? '' : lines.pop() ?? '';

    const completeLines = lines.filter((line) => line.trim().length > 0);
    for (const line of completeLines) {
      try {
        await this.options.onLine(line);
      } catch (error) {
        this.options.onError?.(error);
      }
    }
  }

  private async ensureFileIfNeeded(): Promise<void> {
    if (!this.options.createIfMissing) return;

    try {
      await readFile(this.options.filePath, 'utf8');
    } catch {
      await writeFile(this.options.filePath, '', 'utf8');
    }
  }
}
