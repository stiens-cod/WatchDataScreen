import cors from 'cors';
import express from 'express';
import { initializeDatabase } from './import-data.mjs';
import { streamIntervalMs } from './config.mjs';

const app = express();
app.use(cors());
app.use(express.json());

const pool = await initializeDatabase();

const round = (value) => Math.round(value * 10) / 10;
const delta = (current, previous) => !previous ? (current ? 100 : 0) : round(((current - previous) / Math.abs(previous)) * 100);
const trend = (current, previous) => (Math.abs(current - previous) < 0.001 ? 'flat' : current > previous ? 'up' : 'down');
const queryRows = async (sql, params = []) => (await pool.query(sql, params))[0];

async function buildSnapshot() {
  const [prefTimes, diskTimes] = await Promise.all([
    queryRows('SELECT DISTINCT `ts` FROM `pref_tsar` ORDER BY `ts`'),
    queryRows('SELECT DISTINCT `sample_time` FROM `disk_tsar` ORDER BY `sample_time`'),
  ]);

  const prefList = prefTimes.map((item) => new Date(item.ts));
  const diskList = diskTimes.map((item) => new Date(item.sample_time));
  const tick = Math.floor(Date.now() / streamIntervalMs);
  const prefIndex = prefList.length ? tick % prefList.length : 0;
  const diskIndex = diskList.length ? tick % diskList.length : 0;
  const prevPrefIndex = prefList.length ? (prefIndex - 1 + prefList.length) % prefList.length : 0;
  const prevDiskIndex = diskList.length ? (diskIndex - 1 + diskList.length) % diskList.length : 0;
  const prefTime = prefList[prefIndex];
  const prevPrefTime = prefList[prevPrefIndex];
  const diskTime = diskList[diskIndex];
  const prevDiskTime = diskList[prevDiskIndex];

  const [[hostCountRow], [avgCpuRow], [prevAvgCpuRow], [avgDiskRow], [prevAvgDiskRow], [alertRow], [prevAlertRow]] = await Promise.all([
    queryRows('SELECT COUNT(*) AS count FROM `host_detail`'),
    queryRows("SELECT COALESCE(AVG(`value`), 0) AS value FROM `pref_tsar` WHERE `ts` = ? AND `mod` = 'cpu_usage'", [prefTime]),
    queryRows("SELECT COALESCE(AVG(`value`), 0) AS value FROM `pref_tsar` WHERE `ts` = ? AND `mod` = 'cpu_usage'", [prevPrefTime]),
    queryRows("SELECT COALESCE(AVG(`value`), 0) AS value FROM `disk_tsar` WHERE `sample_time` = ? AND `mod` LIKE '%_util'", [diskTime]),
    queryRows("SELECT COALESCE(AVG(`value`), 0) AS value FROM `disk_tsar` WHERE `sample_time` = ? AND `mod` LIKE '%_util'", [prevDiskTime]),
    queryRows("SELECT COUNT(DISTINCT `hostid`) AS count FROM `pref_tsar` WHERE `ts` = ? AND ((`mod` = 'cpu_usage' AND `value` >= 80) OR (`mod` = 'load5' AND `value` >= 8) OR (`mod` = 'proc_block' AND `value` >= 10))", [prefTime]),
    queryRows("SELECT COUNT(DISTINCT `hostid`) AS count FROM `pref_tsar` WHERE `ts` = ? AND ((`mod` = 'cpu_usage' AND `value` >= 80) OR (`mod` = 'load5' AND `value` >= 8) OR (`mod` = 'proc_block' AND `value` >= 10))", [prevPrefTime]),
  ]);

  const trendRows = await queryRows("SELECT DATE_FORMAT(`ts`, '%m-%d %H:%i') AS label, ROUND(AVG(`value`), 2) AS avgValue FROM `pref_tsar` WHERE `mod` = 'cpu_usage' AND `ts` <= ? GROUP BY `ts` ORDER BY `ts` DESC LIMIT 12", [prefTime]);
  trendRows.reverse();

  const rankingRows = await queryRows("SELECT p.`hostid`, ROUND(p.`value`, 2) AS cpuUsage FROM `pref_tsar` p WHERE p.`ts` = ? AND p.`mod` = 'cpu_usage' ORDER BY p.`value` DESC LIMIT 6", [prefTime]);
  const tagRows = await queryRows("SELECT `tag`, ROUND(AVG(`value`), 2) AS avgValue FROM `pref_tsar` WHERE `ts` = ? GROUP BY `tag` UNION ALL SELECT `tag`, ROUND(AVG(`value`), 2) AS avgValue FROM `disk_tsar` WHERE `sample_time` = ? GROUP BY `tag`", [prefTime, diskTime]);
  const overviewRows = await queryRows("SELECT h.`hostid`, h.`location1`, MAX(CASE WHEN p.`mod` = 'cpu_usage' THEN p.`value` END) AS cpuUsage FROM `pref_tsar` p JOIN `host_detail` h ON h.`hostid` = p.`hostid` WHERE p.`ts` = ? GROUP BY h.`hostid`, h.`location1` ORDER BY cpuUsage DESC LIMIT 6", [prefTime]);

  const tagMap = new Map(tagRows.map((row) => [row.tag, Number(row.avgValue)]));
  const positions = [[18, 60], [30, 42], [42, 70], [54, 28], [66, 48], [24, 32]];

  const avgCpu = Number(avgCpuRow.value || 0);
  const prevAvgCpu = Number(prevAvgCpuRow.value || 0);
  const avgDisk = Number(avgDiskRow.value || 0);
  const prevAvgDisk = Number(prevAvgDiskRow.value || 0);
  const alertCount = Number(alertRow.count || 0);
  const prevAlertCount = Number(prevAlertRow.count || 0);

  const categories = [
    ['CPU', Math.max(1, Math.min(100, tagMap.get('cpu_percent') || avgCpu))],
    ['内存', Math.max(1, Math.min(100, (tagMap.get('mem_metric') || 0) / 2048))],
    ['网络', Math.max(1, Math.min(100, (tagMap.get('net_speed_mb') || 0) * 2))],
    ['负载', Math.max(1, Math.min(100, (tagMap.get('load_average') || 0) * 12))],
    ['进程', Math.max(1, Math.min(100, tagMap.get('proc_count') || 0))],
    ['磁盘', Math.max(1, Math.min(100, tagMap.get('disk_util_percent') || avgDisk))],
  ];

  return {
    title: '监控数据大屏',
    subtitle: 'WatchDataScreen',
    latestTimestamp: prefTime ? prefTime.toISOString().slice(0, 19).replace('T', ' ') : '',
    summaryMetrics: [
      { key: 'hosts', label: '在线主机数', value: Number(hostCountRow.count || 0), unit: '', delta: 0, trend: 'flat' },
      { key: 'alerts', label: '实时告警数', value: alertCount, unit: '', delta: delta(alertCount, prevAlertCount), trend: trend(alertCount, prevAlertCount) },
      { key: 'cpu', label: '平均CPU使用率', value: round(avgCpu), unit: '%', delta: delta(avgCpu, prevAvgCpu), trend: trend(avgCpu, prevAvgCpu) },
      { key: 'disk', label: '平均磁盘利用率', value: round(avgDisk), unit: '%', delta: delta(avgDisk, prevAvgDisk), trend: trend(avgDisk, prevAvgDisk) },
    ],
    trendData: trendRows.map((row) => ({ time: row.label, value: Number(row.avgValue) })),
    categoryDistribution: categories.map(([name, value]) => ({ name, value: round(value) })),
    rankingData: rankingRows.map((row) => ({ city: row.hostid, value: Number(row.cpuUsage) })),
    radarData: {
      indicators: [
        { name: 'CPU稳定', max: 100 },
        { name: '内存健康', max: 100 },
        { name: '网络吞吐', max: 100 },
        { name: '磁盘健康', max: 100 },
        { name: '负载表现', max: 100 },
        { name: '进程状态', max: 100 },
      ],
      values: [
        round(100 - Math.min(100, avgCpu)),
        round(100 - Math.min(100, (tagMap.get('mem_metric') || 0) / 1024)),
        round(Math.min(100, (tagMap.get('net_speed_mb') || 0) * 4)),
        round(100 - Math.min(100, avgDisk)),
        round(100 - Math.min(100, (tagMap.get('load_average') || 0) * 12)),
        round(100 - Math.min(100, (tagMap.get('proc_count') || 0) * 2)),
      ],
    },
    activityList: [
      { id: 'a1', level: 'info', title: '监控快照已刷新', timestamp: prefTime.toTimeString().slice(0, 8), description: '当前监控窗口已同步到新的采样时间点。' },
      { id: 'a2', level: avgCpu >= 80 ? 'warn' : 'info', title: avgCpu >= 80 ? 'CPU 压力接近阈值' : 'CPU 运行状态平稳', timestamp: prefTime.toTimeString().slice(0, 8), description: avgCpu >= 80 ? '当前平均 CPU 使用率较高，建议关注高负载主机。' : '当前平均 CPU 使用率处于合理区间。' },
      { id: 'a3', level: avgDisk >= 75 ? 'warn' : 'info', title: avgDisk >= 75 ? '磁盘利用率偏高' : '磁盘读写正常', timestamp: prefTime.toTimeString().slice(0, 8), description: avgDisk >= 75 ? '部分磁盘设备已接近高利用率区间。' : '当前磁盘平均利用率整体平稳。' },
      { id: 'a4', level: alertCount > 0 ? 'error' : 'info', title: alertCount > 0 ? '发现实时告警' : '当前无严重告警', timestamp: prefTime.toTimeString().slice(0, 8), description: alertCount > 0 ? '当前存在达到阈值的主机，需要及时排查。' : '当前监控窗口未发现严重异常主机。' },
    ],
    overviewNodes: overviewRows.map((row, index) => ({ name: row.hostid, x: positions[index][0], y: positions[index][1], value: Number(row.cpuUsage || 0) })),
  };
}

app.get('/api/dashboard', async (_req, res) => {
  res.json(await buildSnapshot());
});

const clients = new Set();
app.get('/api/dashboard/stream', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  if (typeof res.flushHeaders === 'function') res.flushHeaders();
  clients.add(res);
  res.write(`event: snapshot\ndata: ${JSON.stringify(await buildSnapshot())}\n\n`);
  req.on('close', () => clients.delete(res));
});

globalThis.setInterval(async () => {
  const payload = JSON.stringify(await buildSnapshot());
  for (const client of clients) {
    client.write(`event: snapshot\ndata: ${payload}\n\n`);
  }
}, streamIntervalMs);

app.listen(8080, () => {
  globalThis.console.log('WatchDataScreen backend listening on http://127.0.0.1:8080');
});
