import { describe, expect, it } from 'vitest';
import { detectSourceFromLine, parseTransitionBySource } from '../src/adapters/source-parser.js';

describe('source parser', () => {
  it('routes parsing by source', () => {
    const codex = parseTransitionBySource(
      'codex',
      '{"actorId":"dex","kind":"tool_call","timestamp":"2026-03-24T16:25:00.000Z","payload":{}}'
    );
    const claude = parseTransitionBySource(
      'claude',
      '{"assistant":"atlas","event":"file_read","time":"2026-03-24T16:25:01.000Z","payload":{}}'
    );
    const cursor = parseTransitionBySource(
      'cursor',
      '{"worker":"uma","type":"error","ts":"2026-03-24T16:25:02.000Z","payload":{}}'
    );
    const gemini = parseTransitionBySource(
      'gemini',
      '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T16:25:03.000Z","payload":{}}'
    );

    expect(codex?.nextState).toBe('typing');
    expect(claude?.nextState).toBe('reading');
    expect(cursor?.nextState).toBe('error');
    expect(gemini?.nextState).toBe('typing');
  });

  it('detects source automatically by line payload', () => {
    const s1 = detectSourceFromLine(
      '{"assistant":"atlas","event":"file_read","time":"2026-03-24T16:25:01.000Z","payload":{}}'
    );
    const s2 = detectSourceFromLine(
      '{"worker":"uma","type":"error","ts":"2026-03-24T16:25:02.000Z","payload":{}}'
    );
    const s3 = detectSourceFromLine(
      '{"actorId":"dex","kind":"tool_call","timestamp":"2026-03-24T16:25:00.000Z","payload":{}}'
    );
    const s4 = detectSourceFromLine(
      '{"model":"gemini-cli","event":"tool_call","time":"2026-03-24T16:25:03.000Z","payload":{}}'
    );

    expect(s1).toBe('claude');
    expect(s2).toBe('cursor');
    expect(s3).toBe('codex');
    expect(s4).toBe('gemini');
  });

  it('parses transitions in auto mode', () => {
    const claude = parseTransitionBySource(
      'auto',
      '{"assistant":"morgan","event":"file_read","time":"2026-03-24T16:33:00.000Z","payload":{}}'
    );
    const cursor = parseTransitionBySource(
      'auto',
      '{"worker":"aria","type":"waiting_approval","ts":"2026-03-24T16:33:01.000Z","payload":{}}'
    );

    expect(claude?.nextState).toBe('reading');
    expect(cursor?.nextState).toBe('waiting');
  });
});
