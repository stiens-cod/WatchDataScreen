import fs from 'node:fs/promises';
import path from 'node:path';
import iconv from 'iconv-lite';
import mysql from 'mysql2/promise';
import { dataDir, dbConfig } from './config.mjs';

const schemaSql = [
  'CREATE DATABASE IF NOT EXISTS `watch_data_screen` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
  'USE `watch_data_screen`;',
  'CREATE TABLE IF NOT EXISTS `host_detail` (`hostid` VARCHAR(32) NOT NULL PRIMARY KEY, `hostname` VARCHAR(255) NOT NULL, `owner_name` VARCHAR(64) NOT NULL, `model` VARCHAR(128) NOT NULL, `location1` VARCHAR(64) NOT NULL, `location2` VARCHAR(64) NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
  'CREATE TABLE IF NOT EXISTS `mod_detail` (`mod` VARCHAR(64) NOT NULL PRIMARY KEY, `type` VARCHAR(16) NOT NULL, `desc_text` VARCHAR(255) NOT NULL, `unit` VARCHAR(32) DEFAULT \'\', `tag` VARCHAR(64) NOT NULL, KEY `idx_mod_type` (`type`), KEY `idx_mod_tag` (`tag`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
  'CREATE TABLE IF NOT EXISTS `disk_tsar` (`id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, `ts` BIGINT NOT NULL, `sample_time` DATETIME NOT NULL, `hostid` VARCHAR(32) NOT NULL, `type` VARCHAR(16) NOT NULL, `mod` VARCHAR(64) NOT NULL, `value` DECIMAL(18,4) NOT NULL, `tag` VARCHAR(64) NOT NULL, KEY `idx_disk_time` (`sample_time`), KEY `idx_disk_host` (`hostid`), KEY `idx_disk_mod` (`mod`), KEY `idx_disk_tag` (`tag`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
  'CREATE TABLE IF NOT EXISTS `pref_tsar` (`id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, `ts` DATETIME NOT NULL, `hostid` VARCHAR(32) NOT NULL, `type` VARCHAR(16) NOT NULL, `mod` VARCHAR(64) NOT NULL, `value` DECIMAL(18,4) NOT NULL, `tag` VARCHAR(64) NOT NULL, KEY `idx_pref_time` (`ts`), KEY `idx_pref_host` (`hostid`), KEY `idx_pref_mod` (`mod`), KEY `idx_pref_tag` (`tag`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
].join('\n');

function splitTabs(line) {
  return line.replace(/\r$/, '').split('\t');
}

async function readLines(filePath, encoding = 'utf8') {
  const buffer = await fs.readFile(filePath);
  const content = encoding === 'gbk' ? iconv.decode(buffer, 'gbk') : buffer.toString('utf8');
  return content.split('\n').filter(Boolean);
}

async function chunkInsert(connection, sql, rows, mapper, size = 1000) {
  for (let index = 0; index < rows.length; index += size) {
    const slice = rows.slice(index, index + size);
    await connection.query(sql, [slice.map(mapper)]);
  }
}

export async function initializeDatabase() {
  const admin = await mysql.createConnection({
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password,
    charset: dbConfig.charset,
    multipleStatements: true,
  });
  try {
    await admin.query(schemaSql);
  } finally {
    await admin.end();
  }

  const pool = mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  const connection = await pool.getConnection();
  try {
    const [[hostCountRow]] = await connection.query('SELECT COUNT(*) AS count FROM `host_detail`');
    if (Number(hostCountRow.count) > 0) {
      return pool;
    }

    const hostRows = (await readLines(path.join(dataDir, 'host_detail.dat'), 'gbk')).slice(1).map(splitTabs);
    const modRows = (await readLines(path.join(dataDir, 'mod_detail.dat'), 'gbk')).slice(1).map(splitTabs);
    const diskRows = (await readLines(path.join(dataDir, 'disk_tsar.dat'))).slice(1).map(splitTabs);
    const prefRows = (await readLines(path.join(dataDir, 'pref_tsar.dat'))).slice(1).map(splitTabs);

    await chunkInsert(connection, 'INSERT INTO `host_detail` (`hostid`, `hostname`, `owner_name`, `model`, `location1`, `location2`) VALUES ?', hostRows, (row) => row.slice(0, 6));
    await chunkInsert(connection, 'INSERT INTO `mod_detail` (`mod`, `type`, `desc_text`, `unit`, `tag`) VALUES ?', modRows, (row) => [row[0], row[1], row[2], row[3] ?? '', row[4]]);
    await chunkInsert(connection, 'INSERT INTO `disk_tsar` (`ts`, `sample_time`, `hostid`, `type`, `mod`, `value`, `tag`) VALUES ?', diskRows, (row) => {
      const ts = Number(row[0]);
      return [ts, new Date(ts), row[1], row[2], row[3], Number(row[4]), row[5]];
    }, 2000);
    await chunkInsert(connection, 'INSERT INTO `pref_tsar` (`ts`, `hostid`, `type`, `mod`, `value`, `tag`) VALUES ?', prefRows, (row) => [row[0] + ':00', row[1], row[2], row[3], Number(row[4]), row[5]], 2000);
    return pool;
  } finally {
    connection.release();
  }
}
