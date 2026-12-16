/**
 * Scheduler interface. Real node-cron wiring is Phase 4.
 * Job functions will be callable from a hosted cron HTTP route later.
 */
export type ScheduledJob = {
  id: string;
  description: string;
  cadenceHours: number;
  run: () => Promise<void>;
};

export interface Scheduler {
  start(jobs: ScheduledJob[]): void;
  stop(): void;
}

export const noopScheduler: Scheduler = {
  start() {
    // Phase 4: node-cron every N hours (default 6).
  },
  stop() {},
};
