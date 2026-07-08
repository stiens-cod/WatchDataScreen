USE watch_data_screen;
SET GLOBAL local_infile = 1;

LOAD DATA LOCAL INFILE 'C:/yuand/下载2/WatchDataScreen/data/host_detail.dat'
INTO TABLE host_detail
CHARACTER SET gbk
FIELDS TERMINATED BY '\t'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(hostid, hostname, owner_name, model, location1, location2);

LOAD DATA LOCAL INFILE 'C:/yuand/下载2/WatchDataScreen/data/mod_detail.dat'
INTO TABLE mod_detail
CHARACTER SET gbk
FIELDS TERMINATED BY '\t'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(mod, type, desc_text, unit, tag);

LOAD DATA LOCAL INFILE 'C:/yuand/下载2/WatchDataScreen/data/disk_tsar.dat'
INTO TABLE disk_tsar
CHARACTER SET utf8mb4
FIELDS TERMINATED BY '\t'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(@ts, hostid, type, mod, value, tag)
SET ts = @ts,
    sample_time = FROM_UNIXTIME(@ts / 1000);

LOAD DATA LOCAL INFILE 'C:/yuand/下载2/WatchDataScreen/data/pref_tsar.dat'
INTO TABLE pref_tsar
CHARACTER SET utf8mb4
FIELDS TERMINATED BY '\t'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(@ts, hostid, type, mod, value, tag)
SET ts = STR_TO_DATE(@ts, '%Y-%m-%d %H:%i');
