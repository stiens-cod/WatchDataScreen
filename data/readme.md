# 数据说明文档

## 一、数据概览

| 文件名 | 表名 | 记录数 | 说明 |
|--------|------|--------|------|
| [host_detail.dat](./data/host_detail.dat) | host_detail | 20 | 主机信息明细表（20 台服务器） |
| [mod_detail.dat](./data/mod_detail.dat) | mod_detail | 55 | 指标 MOD 字典表（35 个磁盘指标 + 20 个性能指标） |
| [disk_tsar.dat](./data/disk_tsar.dat) | tsar_detail（type=disk） | 12,000 | 磁盘监控采集明细 |
| [pref_tsar.dat](./data/pref_tsar.dat) | tsar_detail（type=pref） | 67,200 | 性能监控采集明细（20 台主机 × 7 天 × 24 小时 × 20 个指标） |

> 数据时间范围：`2026-07-01 00:00:00` 起
> 
> 主机域名后缀：`hismartlab.cn`
> 
> 分隔符：制表符 `\t`（Tab）

---

## 二、表结构说明

### 1. `host_detail` 主机信息明细表

| 字段 | 类型 | 含义 | 示例 |
|------|------|------|------|
| hostid | string | 主机 ID（主键） | host001 |
| hostname | string | 主机 FQDN 名称 | server-001.hismartlab.cn |
| owner | string | 负责人 | 张三 / 李四 / 王五 |
| model | string | 硬件型号 | Dell R740 / HP DL388 / Lenovo SR650 / Huawei 2288H |
| location1 | string | 机房位置 | A 机房 / B 机房 / C 机房 / D 机房 / E 机房 |
| location2 | string | 机柜编号 | 机柜01 ~ 机柜12 |

### 2. `mod_detail` 指标字典表

| 字段 | 类型 | 含义 | 示例 |
|------|------|------|------|
| mod | string | 指标代码（主键，关联 `tsar_detail.mod`） | sda_util / cpu_usage |
| type | string | 资源类型 | disk / pref |
| desc | string | 指标中文说明 | 磁盘A使用率 / 用户态CPU使用率 |
| unit | string | 单位 | % / MB / MB/s / ms / req/s / sectors/s / pkt/s / 个 |
| tag | string | 指标分类标签 | disk_util_percent / cpu_percent |

#### 磁盘类指标（`type=disk`，共 35 个）

按磁盘 `sda / sdb / sdc / sdd / sde` 与以下 7 个指标组合构成：

| 指标后缀 | 说明 | 单位 | 分类 tag |
|----------|------|------|----------|
| `_rqm` | 每秒合并读请求数 | req/s | disk_rqm_per_sec |
| `_read` | 每秒读取扇区数 | sectors/s | disk_rw_sectors |
| `_write` | 每秒写入扇区数 | sectors/s | disk_rw_sectors |
| `_avgrq` | 平均请求扇区大小 | sectors | disk_other_metric |
| `_await` | 平均 I/O 等待时间 | ms | disk_latency_ms |
| `_util` | 磁盘使用率 | % | disk_util_percent |
| `_svctm` | 平均服务时间 | ms | disk_latency_ms |

#### 性能类指标（`type=pref`，共 20 个）

| 分类 | mod | 说明 | 单位 | tag |
|------|-----|------|------|-----|
| CPU | cpu_user | 用户态 CPU 使用率 | % | cpu_percent |
| CPU | cpu_sys | 系统态 CPU 使用率 | % | cpu_percent |
| CPU | cpu_wait | IO 等待 CPU 使用率 | % | cpu_percent |
| CPU | cpu_idle | CPU 空闲率 | % | cpu_percent |
| CPU | cpu_usage | CPU 综合使用率 | % | cpu_percent |
| 内存 | mem_used | 已使用内存 | MB | mem_metric |
| 内存 | mem_free | 空闲内存 | MB | mem_metric |
| 内存 | mem_buff | 缓冲区内存 | MB | mem_metric |
| 内存 | mem_cache | 缓存内存 | MB | mem_metric |
| 内存 | mem_swap | 交换区使用量 | MB | mem_metric |
| 网络 | net_in | 网络入站带宽 | MB/s | net_speed_mb |
| 网络 | net_out | 网络出站带宽 | MB/s | net_speed_mb |
| 网络 | net_pktin | 每秒入站数据包数 | pkt/s | net_packets |
| 网络 | net_pktout | 每秒出站数据包数 | pkt/s | net_packets |
| 负载 | load1 | 1 分钟平均负载 |  | load_average |
| 负载 | load5 | 5 分钟平均负载 |  | load_average |
| 负载 | load15 | 15 分钟平均负载 |  | load_average |
| 进程 | proc_run | 运行中进程数 | 个 | proc_count |
| 进程 | proc_block | 阻塞进程数 | 个 | proc_count |
| 进程 | proc_total | 总进程数 | 个 | proc_count |

### 3. `disk_tsar.dat` / `pref_tsar.dat` 采集明细表

两个文件结构相同，通过 `type` 字段区分磁盘（disk）或性能（pref）。

| 字段 | 类型 | 含义 | 关联 |
|------|------|------|------|
| ts | long | 采集时间戳（毫秒） | - |
| hostid | string | 主机 ID | `host_detail.hostid` |
| type | string | 资源类型 | disk / pref |
| mod | string | 指标代码 | `mod_detail.mod` |
| value | string | 采集值（数值字符串） | 对应 `mod_detail.unit` |
| tag | string | 指标分类标签 | `mod_detail.tag` |

---

## 三、ER 关系

```text
host_detail (1) ---- hostid ---- (N) tsar_detail
                               |
                               | mod
                               v
                          mod_detail (1)
```

- `host_detail` 1 : N `tsar_detail`
- `mod_detail` 1 : N `tsar_detail`
- `tsar_detail` 由 `disk_tsar.dat` 与 `pref_tsar.dat` 共同组成

---

## 四、样例说明

数据文件均为制表符分隔的明细表，适合后续用于：

- 监控数据大屏开发
- 主机资源概览展示
- 磁盘与性能指标分析
- 趋势图、告警图、排行榜等可视化模块
