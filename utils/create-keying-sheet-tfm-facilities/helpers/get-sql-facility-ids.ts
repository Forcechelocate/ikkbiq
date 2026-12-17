// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { FeeRecordEntity } from '@ukef/dtfs2-common';
import { DataSource } from 'typeorm';

export const getSqlFacilityIds = async (dataSource: DataSource): Promise<string[]> => {
  const feeRecordRows = await dataSource.manager.find(FeeRecordEntity, { select: ['facilityId'] });

  return [...new Set(feeRecordRows.map(({ facilityId }) => facilityId))];
};
