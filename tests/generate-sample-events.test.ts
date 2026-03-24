import { describe, expect, it } from 'vitest';
import { generateSampleLines } from '../src/cli/generate-sample-events.js';

describe('generate sample events', () => {
  it('generates codex-compatible lines', () => {
    const lines = generateSampleLines('codex', 3);
    const first = JSON.parse(lines[0]) as Record<string, unknown>;
    expect(lines.length).toBe(3);
    expect(typeof first.actorId).toBe('string');
    expect(typeof first.kind).toBe('string');
  });

  it('generates mixed lines in auto-mixed mode', () => {
    const lines = generateSampleLines('auto-mixed', 6);
    const parsed = lines.map((line) => JSON.parse(line) as Record<string, unknown>);
    const hasCodex = parsed.some((item) => 'actorId' in item);
    const hasClaude = parsed.some((item) => 'assistant' in item);
    const hasCursor = parsed.some((item) => 'worker' in item);

    expect(hasCodex).toBe(true);
    expect(hasClaude).toBe(true);
    expect(hasCursor).toBe(true);
  });

  it('generates gemini-compatible lines', () => {
    const lines = generateSampleLines('gemini', 2);
    const first = JSON.parse(lines[0]) as Record<string, unknown>;
    expect(typeof first.model).toBe('string');
    expect(typeof first.event).toBe('string');
  });
});
