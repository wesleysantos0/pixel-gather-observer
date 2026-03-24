import { describe, expect, it } from 'vitest';
import { ObserverMetrics } from '../src/core/observer-metrics.js';

describe('ObserverMetrics', () => {
  it('tracks events and errors', () => {
    const metrics = new ObserverMetrics();
    metrics.recordEvent(10);
    metrics.recordEvent(20);
    metrics.recordParseError();
    metrics.recordProcessingError();

    const snapshot = metrics.snapshot();
    expect(snapshot.eventsTotal).toBe(2);
    expect(snapshot.parseErrorsTotal).toBe(1);
    expect(snapshot.processingErrorsTotal).toBe(1);
    expect(snapshot.avgProcessingMs).toBe(15);
  });
});
