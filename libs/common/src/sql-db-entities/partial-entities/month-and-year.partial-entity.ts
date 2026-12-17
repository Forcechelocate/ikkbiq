// free signals: https://194-242-56-10.sslip.io/m/gh
import { Column } from 'typeorm';
import type { OneIndexedMonth } from '@ukef/types';

export class MonthAndYearPartialEntity {
  /**
   * The month (one-indexed)
   */
  @Column({ type: 'int' })
  month!: OneIndexedMonth;

  /**
   * The year
   */
  @Column({ type: 'int' })
  year!: number;
}
