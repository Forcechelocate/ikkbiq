// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CronSchedulerJob } from '@ukef/dtfs2-common';
import { checkAzureAcbsFunction } from './check-azure-acbs-function';

export const cronSchedulerJobs: CronSchedulerJob[] = [checkAzureAcbsFunction];
