import { logger } from '../logs/logger';
import { getDataSourceMode } from '../services/dataSource';

export async function initializeMocking() {
  if (getDataSourceMode() !== 'mock') {
    return;
  }

  logger.info('Mock data source enabled');
}
