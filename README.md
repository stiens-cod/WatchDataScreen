# WatchDataScreen

监控数据大屏，一个基于 `Vue 3 + Node.js + MySQL` 的实时监控可视化项目。

仓库地址：<https://github.com/stiens-cod/WatchDataScreen>

## 项目定位

`WatchDataScreen` 用于将主机监控数据、磁盘监控数据与性能指标数据接入 MySQL，并通过 Node.js 后端完成聚合、实时推送，再由前端数据大屏完成可视化展示。

这个项目适合作为：

- 数据大屏项目实战模板
- Vue 3 + Node.js + MySQL 全栈练习项目
- 监控指标可视化教学示例
- 从原始表单数据到数据库再到大屏展示的完整样例

## 技术栈

- Vue 3
- Vite
- TypeScript
- ECharts
- Pinia
- Axios
- Node.js
- Express
- MySQL 8
- mysql2
- Vitest
- Playwright
- ESLint
- Prettier
- Stylelint

## 当前能力

- 4 份 `.dat` 原始监控数据已整理到 `data/`
- 已提供 MySQL 建表脚本
- 已提供 Node.js 数据导入脚本
- 已提供 Node.js 实时接口与 SSE 推送
- 已完成监控数据大屏前端页面
- 已完成前后端联调

## 数据说明

数据目录：[`data/`](./data)

包含以下文件：

- `host_detail.dat`
- `mod_detail.dat`
- `disk_tsar.dat`
- `pref_tsar.dat`

详细字段说明请参考：[data/readme.md](./data/readme.md)

## 数据库设计

项目当前使用 MySQL 数据库 `watch_data_screen`，核心表如下：

- `host_detail`
- `mod_detail`
- `disk_tsar`
- `pref_tsar`

SQL 脚本目录：[`sql/`](./sql)

- [01_schema.sql](./sql/01_schema.sql)
- [02_load_data.sql](./sql/02_load_data.sql)

## 运行方式

安装依赖：

```bash
npm install
```

初始化数据库：

```bash
npm run db:init
```

启动前后端开发环境：

```bash
npm run dev
```

默认访问地址：

```bash
http://127.0.0.1:5173
```

后端接口地址：

```bash
http://127.0.0.1:8080/api/dashboard
```

## 可用脚本

```bash
npm run dev
npm run dev:client
npm run dev:server
npm run db:init
npm run build
npm run lint
npm run test
npm run test:e2e
```

## 目录结构

```text
WatchDataScreen/
├─ backend/
├─ data/
├─ scripts/
├─ sql/
├─ src/
├─ tests/
├─ README.md
├─ LICENSE
└─ package.json
```

## 当前验证情况

已完成以下验证：

- MySQL 四张表导入成功
- 前端构建成功
- 单元测试通过
- 代码规范检查通过
- 接口联调通过
- 页面可正常展示监控指标与实时动态

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
