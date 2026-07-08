CREATE DATABASE IF NOT EXISTS watch_data_screen DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE watch_data_screen;

CREATE TABLE IF NOT EXISTS host_detail (
  hostid VARCHAR(32) NOT NULL PRIMARY KEY,
  hostname VARCHAR(255) NOT NULL,
  owner_name VARCHAR(64) NOT NULL,
  model VARCHAR(128) NOT NULL,
  location1 VARCHAR(64) NOT NULL,
  location2 VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS mod_detail (
  mod VARCHAR(64) NOT NULL PRIMARY KEY,
  type VARCHAR(16) NOT NULL,
  desc_text VARCHAR(255) NOT NULL,
  unit VARCHAR(32) DEFAULT '',
  tag VARCHAR(64) NOT NULL,
  KEY idx_mod_type (type),
  KEY idx_mod_tag (tag)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS disk_tsar (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ts BIGINT NOT NULL,
  sample_time DATETIME NOT NULL,
  hostid VARCHAR(32) NOT NULL,
  type VARCHAR(16) NOT NULL,
  mod VARCHAR(64) NOT NULL,
  value DECIMAL(18,4) NOT NULL,
  tag VARCHAR(64) NOT NULL,
  KEY idx_disk_time (sample_time),
  KEY idx_disk_host (hostid),
  KEY idx_disk_mod (mod),
  KEY idx_disk_tag (tag)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS pref_tsar (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ts DATETIME NOT NULL,
  hostid VARCHAR(32) NOT NULL,
  type VARCHAR(16) NOT NULL,
  mod VARCHAR(64) NOT NULL,
  value DECIMAL(18,4) NOT NULL,
  tag VARCHAR(64) NOT NULL,
  KEY idx_pref_time (ts),
  KEY idx_pref_host (hostid),
  KEY idx_pref_mod (mod),
  KEY idx_pref_tag (tag)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
