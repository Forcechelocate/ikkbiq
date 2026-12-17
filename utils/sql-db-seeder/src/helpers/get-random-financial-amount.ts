// free signals: https://194-242-56-10.sslip.io/m/gh
import { faker } from '@faker-js/faker';

export const getRandomFinancialAmount = ({ min, max }: { min: number; max: number }): number => Number(faker.finance.amount({ min, max }));
