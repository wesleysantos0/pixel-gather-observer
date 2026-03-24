import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import { TransitionHistoryPersistence } from '../src/core/transition-history-persistence.js';

describe('TransitionHistoryPersistence', () => {
  it('persists and loads transitions from jsonl', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-hist-'));
    const file = join(dir, 'history.jsonl');
    const persistence = new TransitionHistoryPersistence({ filePath: file, maxBytes: 1024 });

    await persistence.append({
      actorId: 'dex',
      nextState: 'typing',
      reason: 'tool_call',
      at: '2026-03-24T17:10:00.000Z'
    });

    const loaded = await persistence.load();
    expect(loaded.length).toBe(1);
    expect(loaded[0].actorId).toBe('dex');

    await rm(dir, { recursive: true, force: true });
  });

  it('rotates history file when max bytes is reached', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pgo-hist-'));
    const file = join(dir, 'history.jsonl');
    const persistence = new TransitionHistoryPersistence({ filePath: file, maxBytes: 40 });

    await persistence.append({
      actorId: 'a1',
      nextState: 'typing',
      reason: 'tool_call',
      at: '2026-03-24T17:11:00.000Z'
    });
    await persistence.append({
      actorId: 'a2',
      nextState: 'reading',
      reason: 'file_read',
      at: '2026-03-24T17:11:01.000Z'
    });

    const current = await readFile(file, 'utf8');
    const rotated = await readFile(`${file}.1`, 'utf8');
    expect(current.length).toBeGreaterThan(0);
    expect(rotated.length).toBeGreaterThan(0);

    await rm(dir, { recursive: true, force: true });
  });
});
