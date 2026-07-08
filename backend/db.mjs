import mysql from 'mysql2/promise';
import { dbConfig } from './config.mjs';

export async function createPool() {
  return mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}
