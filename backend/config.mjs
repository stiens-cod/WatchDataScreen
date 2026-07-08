import path from 'node:path';
import process from 'node:process';

export const projectRoot = process.cwd();
export const dataDir = path.join(projectRoot, 'data');
export const dbConfig = {
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'abc123',
  database: 'watch_data_screen',
  charset: 'utf8mb4',
  decimalNumbers: true,
  multipleStatements: true,
};
export const streamIntervalMs = 5000;