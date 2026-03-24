import { describe, expect, it } from 'vitest';
import { runSmokeTest } from '../src/cli/smoke-test.js';

describe('smoke test cli', () => {
  it('runs end-to-end smoke successfully', async () => {
    await expect(runSmokeTest()).resolves.toBeUndefined();
  }, 15_000);
});
