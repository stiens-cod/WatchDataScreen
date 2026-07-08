import { initializeDatabase } from './import-data.mjs';

const pool = await initializeDatabase();
await pool.end();
globalThis.console.log('Database initialized.');