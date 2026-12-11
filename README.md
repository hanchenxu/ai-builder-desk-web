# ai-builder-desk-web

ai-builder-desk 项目的前端应用：基于 Ant Design Pro v6 脚手架的中后台系统，对接独立的 FastAPI 后端（[`../ai-builder-desk-backend`](../ai-builder-desk-backend)）。

- **技术栈**：React 19 · antd 6 · Umi Max 4 · utoopack（Turbopack）· Tailwind CSS v4 · Biome · vitest
- **环境要求**：Node ≥ 22（`.nvmrc` 已声明）；npm（package-lock.json）

## 快速开始

```bash
# 1. 启动后端（ai-builder-desk-backend/，端口 8002）
uv run uvicorn app.main:app --reload --port 8002

# 2. 启动前端（ai-builder-desk-web/，端口 8000）
npm install
npm start
```

打开 http://localhost:8000 ，经登录页底部「注册账号」创建账号后登录（系统不预置任何账号，注册是唯一入口）；忘记密码走「用户名+注册邮箱」重置。需要 admin 权限（如 `/system` 管理菜单）时，按后端 README 的方法手工提权。

登录后可进入「测试用例」菜单：先在「用例库管理」建库并配置成员，再从「用例工作台」维护目录与用例。任何登录用户都可建库，创建人自动成为该库管理员。

> 后端端口固定 8002：dev server 跑在 8000 时，utoopack 会占用 8001 作内部端口。
> `config/proxy.ts` 已把 `/api/**` 代理到 `http://localhost:8002`。

## 与后端的契约链路

服务层由 OpenAPI 契约自动生成，**不要手改** `src/services/ai-builder-desk-backend/`：

```bash
# 后端接口/模型变更后，同步契约快照并重新生成
curl -s http://127.0.0.1:8002/openapi.json > config/oneapi.json
npm run openapi        # 重新生成 src/services/ai-builder-desk-backend/
# 然后按编译报错适配页面，npm run lint + npm test 验证
```

目录名 `ai-builder-desk-backend` 由 `config/config.ts` 的 `openAPI.projectName` 指定，语义为"调用的后端"。

## 统一响应包络与错误处理

后端所有响应恒为 HTTP 200 + `{code, message, data}`，`code !== 0` 即业务错误。
前端收口点在 `src/requestErrorConfig.ts`：响应拦截器按 code 抛错，errorHandler 分流处理
（40100 清 token 跳登录页，其余 toast 中文提示）；页面需自行处理错误时传 `skipErrorHandler: true`
并内联展示——登录页 40101（账密错误）、注册页 40901（用户名已存在）、忘记密码页 40402（用户名与邮箱不匹配）。
错误码定义见后端 `app/exceptions.py`，前端镜像在 `ErrorCode` 常量，两端保持对齐；用例库新增码段：40310 库无权限、40410~40412 库/目录/用例不存在、40910~40915 code 重复/目录非空/库非空/成员需含 admin 等。

## 功能页面

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/cases/library` | 用例库管理 | ProTable 列表 + 关键字/启停筛选、库 CRUD 与启停、成员配置弹窗（全量覆盖，用户名手输由后端校验）、跳转工作台 |
| `/cases/workbench` | 用例工作台 | 三栏布局：左目录树（新建/编辑/删除/同层上下移、按名搜索定位）、中用例列表（多维筛选 + CRUD）、右详情 Drawer（Descriptions + 结构化步骤）；`library_id` 由 URL query 带入 |
| `/system/group`、`/system/constants` | 组织/常量管理 | 系统 admin 可见（`access: canAdmin`），复用常量接口的树形/平铺视图 |
| `/account/settings` | 个人设置 | 头像下拉入口，隐藏于菜单；资料更新与改密 |

用例字段定义见后端 README「测试用例字段」；步骤通过 `ProFormList` 动态维护，界面限制 0~30 步，与后端 `step_no` 1~30 对齐。库成员角色为 `admin`（读写含成员配置）/`viewer`（只读），系统 admin 全库可读写；前端不重复做权限判断，由后端按可见库过滤并在写接口前置校验。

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
