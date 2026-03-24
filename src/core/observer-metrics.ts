export interface ObserverMetricsSnapshot {
  startedAt: string;
  uptimeMs: number;
  eventsTotal: number;
  parseErrorsTotal: number;
  processingErrorsTotal: number;
  avgProcessingMs: number;
  eventsPerMinute: number;
  lastEventAt: string | null;
  lastParseErrorAt: string | null;
  lastProcessingErrorAt: string | null;
}

export class ObserverMetrics {
  private readonly startedAtEpoch = Date.now();
  private readonly startedAtIso = new Date(this.startedAtEpoch).toISOString();
  private eventsTotal = 0;
  private parseErrorsTotal = 0;
  private processingErrorsTotal = 0;
  private totalProcessingMs = 0;
  private lastEventAt: string | null = null;
  private lastParseErrorAt: string | null = null;
  private lastProcessingErrorAt: string | null = null;

  recordEvent(processingMs: number): void {
    this.eventsTotal += 1;
    this.totalProcessingMs += Math.max(0, processingMs);
    this.lastEventAt = new Date().toISOString();
  }

  recordParseError(): void {
    this.parseErrorsTotal += 1;
    this.lastParseErrorAt = new Date().toISOString();
  }

  recordProcessingError(): void {
    this.processingErrorsTotal += 1;
    this.lastProcessingErrorAt = new Date().toISOString();
  }

  snapshot(): ObserverMetricsSnapshot {
    const uptimeMs = Date.now() - this.startedAtEpoch;
    const avgProcessingMs = this.eventsTotal > 0 ? this.totalProcessingMs / this.eventsTotal : 0;
    const eventsPerMinute = uptimeMs > 0 ? (this.eventsTotal / uptimeMs) * 60_000 : 0;

    return {
      startedAt: this.startedAtIso,
      uptimeMs,
      eventsTotal: this.eventsTotal,
      parseErrorsTotal: this.parseErrorsTotal,
      processingErrorsTotal: this.processingErrorsTotal,
      avgProcessingMs,
      eventsPerMinute,
      lastEventAt: this.lastEventAt,
      lastParseErrorAt: this.lastParseErrorAt,
      lastProcessingErrorAt: this.lastProcessingErrorAt
    };
  }
}
