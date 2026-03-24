import { mkdtemp, rm, writeFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import { FileLogObserver } from '../src/core/file-log-observer.js';

describe('FileLogObserver', () => {
  it('reads only appended lines after initialization by default', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-'));
    const file = join(dir, 'events.log');
    await writeFile(file, '{"kind":"old"}\n', 'utf8');

    const lines: string[] = [];
    const observer = new FileLogObserver({
      filePath: file,
      onLine: (line) => {
        lines.push(line);
      }
    });

    await observer.initialize();
    await appendFile(file, '{"kind":"new-1"}\n{"kind":"new-2"}\n', 'utf8');
    await observer.poll();

    expect(lines).toEqual(['{"kind":"new-1"}', '{"kind":"new-2"}']);
    await rm(dir, { recursive: true, force: true });
  });

  it('continues processing after line-level error', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-'));
    const file = join(dir, 'events.log');
    await writeFile(file, '', 'utf8');

    const lines: string[] = [];
    const errors: unknown[] = [];
    const observer = new FileLogObserver({
      filePath: file,
      fromStart: true,
      onLine: (line) => {
        if (line.includes('bad')) {
          throw new Error('parse-fail');
        }
        lines.push(line);
      },
      onError: (error) => errors.push(error)
    });

    await observer.initialize();
    await appendFile(file, 'good-line\nbad-line\ngood-line-2\n', 'utf8');
    await observer.poll();

    expect(lines).toEqual(['good-line', 'good-line-2']);
    expect(errors.length).toBe(1);
    await rm(dir, { recursive: true, force: true });
  });

  it('creates file when missing and createIfMissing is enabled', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-'));
    const file = join(dir, 'missing.log');

    const lines: string[] = [];
    const observer = new FileLogObserver({
      filePath: file,
      createIfMissing: true,
      onLine: (line) => {
        lines.push(line);
      }
    });

    await observer.initialize();
    await appendFile(file, 'first-line\n', 'utf8');
    await observer.poll();

    expect(lines).toEqual(['first-line']);
    await rm(dir, { recursive: true, force: true });
  });

  it('buffers partial lines until newline arrives', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-'));
    const file = join(dir, 'partial.log');
    await writeFile(file, '', 'utf8');

    const lines: string[] = [];
    const observer = new FileLogObserver({
      filePath: file,
      fromStart: true,
      onLine: (line) => {
        lines.push(line);
      }
    });

    await observer.initialize();
    await appendFile(file, 'part-1', 'utf8');
    await observer.poll();
    expect(lines).toEqual([]);

    await appendFile(file, '-done\n', 'utf8');
    await observer.poll();
    expect(lines).toEqual(['part-1-done']);

    await rm(dir, { recursive: true, force: true });
  });
});
