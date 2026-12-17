// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CronSchedulerJob } from '@ukef/dtfs2-common';
import { sendReportDueEmailsJob } from './send-report-due-emails-job';
import { sendReportSubmissionPeriodStartEmailsJob } from './send-report-submission-period-start-emails-job';
import { sendReportOverdueEmailsJob } from './send-report-overdue-emails-job';

export const cronSchedulerJobs: CronSchedulerJob[] = [sendReportDueEmailsJob, sendReportSubmissionPeriodStartEmailsJob, sendReportOverdueEmailsJob];
