# explorer-web

explorer 项目的前端应用：基于 Ant Design Pro v6 脚手架的中后台系统，对接独立的 FastAPI 后端（[`../explorer-backend`](../explorer-backend)）。

- **技术栈**：React 19 · antd 6 · Umi Max 4 · utoopack（Turbopack）· Tailwind CSS v4 · Biome · vitest
- **环境要求**：Node ≥ 22（`.nvmrc` 已声明）；npm（package-lock.json）

## 快速开始

```bash
# 1. 启动后端（explorer-backend/，端口 8002）
uv run uvicorn app.main:app --reload --port 8002

# 2. 启动前端（explorer-web/，端口 8000）
npm install
npm start
```

打开 http://localhost:8000 ，演示账号 `admin` / `ant.design`（admin 权限）或 `user` / `ant.design`。

> 后端端口固定 8002：dev server 跑在 8000 时，utoopack 会占用 8001 作内部端口。
> `config/proxy.ts` 已把 `/api/**` 代理到 `http://localhost:8002`。

## 与后端的契约链路

服务层由 OpenAPI 契约自动生成，**不要手改** `src/services/explorer-backend/`：

```bash
# 后端接口/模型变更后，同步契约快照并重新生成
curl -s http://127.0.0.1:8002/openapi.json > config/oneapi.json
npm run openapi        # 重新生成 src/services/explorer-backend/
# 然后按编译报错适配页面，npm run lint + npm test 验证
```

目录名 `explorer-backend` 由 `config/config.ts` 的 `openAPI.projectName` 指定，语义为"调用的后端"。

## 统一响应包络与错误处理

后端所有响应恒为 HTTP 200 + `{code, message, data}`，`code !== 0` 即业务错误。
前端收口点在 `src/requestErrorConfig.ts`：响应拦截器按 code 抛错，errorHandler 分流处理
（40100 清 token 跳登录页，其余 toast 中文提示）；页面需自行处理错误时传 `skipErrorHandler: true`
（如登录页对 40101 做表单内联提示）。错误码定义见后端 `app/exceptions.py`，两端保持对齐。

## 常用脚本

| 脚本 | 说明 |
| --- | --- |
| `npm start` | 开发服务器（8000，`/api/**` 代理到 8002） |
| `npm run build` | 构建生产产物 |
| `npm run lint` | Biome lint + tsc 类型检查 |
| `npm test` / `npm run test:coverage` | 单元测试 / 覆盖率 |
| `npm run openapi` | 按契约快照生成服务层 |
| `npm run biome` / `npm run tsc` | 自动修复 / 仅类型检查 |

提交约定：Conventional Commits（commitlint 校验）；提交前 `npm run lint` 与 `npx antd lint ./src` 零错误。

## 文档

- [docs/cheatsheet.md](./docs/cheatsheet.md) — 工程结构速查表（每个目录/文件的用途与必要性，欢迎页也渲染它）
- [CLAUDE.md](./CLAUDE.md) — AI 协作约定（命令、红线规则、架构要点）

## AI Skills（Claude Code）

内置两个 Claude Code Skills（`.claude/skills/`）：

| Skill | 用途 |
|---|---|
| `/pro-upgrade` | 对比最新 Ant Design Pro 模板并辅助升级，保留业务代码 |
| `/antd` | 查询 antd 组件 API / demo / token，检查废弃用法，跨版本迁移 |

## 支持环境

现代浏览器（Edge / Firefox / Chrome / Safari 最近两个版本）。
