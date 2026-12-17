// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type SchedulerJob = {
  init: () => {
    /**
     * A cron expression representing when the job will run
     */
    schedule: string;
    /**
     * A description of the job
     */
    message: string;
    /**
     * The task to be run by the job
     */
    task: () => Promise<void> | void;
  };
};
