# ai-builder-desk-web 工程结构速查表

> 本文档分析工程内**每个目录与文件的功能及存在必要性**，同时渲染在欢迎页。
> 技术栈：React 19 · antd 6 · Umi Max 4 · utoopack（Turbopack）· Tailwind CSS v4 · Biome · vitest
> 环境要求：**Node ≥ 22**（`.nvmrc` 已声明）。启动：`npm start`（端口 8000，`/api/**` 代理到 FastAPI 后端 8002），账号经登录页「注册账号」创建（系统不预置账号）

**必要性图例**

| 标记 | 含义 |
| --- | --- |
| ✅ 必要 | 框架运行 / 构建 / 测试必需，删除即坏 |
| 🔧 工程基建 | 质量与效率工具，建议保留 |
| 📦 示例参考 | 脚手架演示代码，正式开发时可删可换 |
| ⚠️ 待调整 | 契约/接入有遗留问题，动手前先看说明 |

## 目录总览

```
ai-builder-desk-web/
├── config/           构建与运行配置
├── docs/             项目文档（本文档）
├── public/           原样拷贝的静态资源
├── src/              应用源码
├── tests/            测试基础设施
├── .claude/skills/   Claude Code 技能
├── .github/          CI 与依赖自动更新
└── .husky/           Git 钩子
```

> `node_modules/`、`dist/`、`src/.umi/`、`.turbopack/` 为生成物，不入库，详见文末。

## 一、根目录文件

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `package.json` | 依赖清单与 npm 脚本（见下表） | ✅ |
| `package-lock.json` | 依赖版本锁定，保证可复现安装（本项目用 npm，不用 yarn/pnpm） | ✅ |
| `tsconfig.json` | TypeScript 编译配置（strict 模式） | ✅ |
| `vitest.config.ts` | 测试配置：happy-dom 环境、`@`/`@root`/`@@` 路径别名、v8 覆盖率 | ✅ |
| `biome.json` | Biome lint + 格式化规则。**本项目唯一 linter**，无 ESLint/Prettier | ✅ |
| `tailwind.config.js` | Tailwind 内容扫描路径（`src/**/*.tsx`） | ✅ |
| `tailwind.css` | Tailwind 入口，由 `src/global.tsx` 导入生效 | ✅ |
| `README.md` | 项目说明（快速开始、契约链路、包络约定、脚本一览） | ✅ |
| `CLAUDE.md` | AI 协作约定：命令、红线规则、架构要点 | 🔧 |
| `LICENSE` | MIT 许可（Alipay.inc 版权）。MIT 要求衍生项目保留原版权声明，建议保留 | ✅ |
| `doctor.config.json` | react-doctor 检查规则（配合 `npm run doctor`） | 🔧 |
| `.npmrc` | `legacy-peer-deps=true`，规避 npm peer 依赖冲突 | ✅ |
| `.nvmrc` | 声明 Node 22，`nvm use` 自动读取 | ✅ |
| `.editorconfig` | 跨编辑器的基础格式约定 | 🔧 |
| `.gitignore` | 忽略生成物与本地文件 | ✅ |
| `.commitlintrc.js` | commitlint：提交信息必须符合 Conventional Commits（`feat:`/`fix:`/`chore:`…） | 🔧 |
| `.lintstagedrc` | lint-staged：提交时对暂存文件执行 `biome check --write` | 🔧 |

**package.json 常用脚本**

| 脚本 | 说明 |
| --- | --- |
| `npm start` | 启动开发服务器（端口 8000，`/api/**` 代理到 FastAPI 后端 8002） |
| `npm run build` | 构建生产产物（utoopack） |
| `npm run preview:build` | 构建并本地预览 |
| `npm run lint` | Biome lint + tsc 类型检查 |
| `npm run biome` | Biome 自动修复 |
| `npm run tsc` | 仅类型检查 |
| `npm test` / `test:coverage` | 运行测试 / 覆盖率 |
| `npm run openapi` | 按 `config/oneapi.json`（后端 OpenAPI 快照）生成服务层到 `src/services/ai-builder-desk-backend/` |
| `npm run doctor` | react-doctor 代码体检 |
| `npm run analyze` | 构建产物体积分析 |

> ⚠️ **提交代码前先 `nvm use 22`**：lint-staged 需要 Node ≥ 20，默认 Node 18 会让 pre-commit 钩子崩溃。

## 二、config/ — 构建与运行配置

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `config.ts` | defineConfig 主配置：openAPI、tailwindcss、utoopack（含 `.md` 加载规则）、exportStatic 静态化、define 注入版本号 | ✅ |
| `routes.ts` | 声明式路由表。`name` 即菜单中文文案，`access` 字段控制菜单可见性，`layout: false` 的路由脱离 ProLayout | ✅ |
| `defaultSettings.ts` | ProLayout 布局设置：`layout: 'mix'` + `splitMenus: true` —— 顶部横向一级菜单、左侧二级菜单的关键配置 | ✅ |
| `proxy.ts` | 开发环境代理：`/api/**` → FastAPI 后端 `localhost:8002`。**不能用 8001**：dev server 跑在 8000 时 utoopack 会占用 8001 作内部端口 | ✅ |
| `oneapi.json` | OpenAPI 契约快照，来自 FastAPI 后端的 `/openapi.json`，`npm run openapi` 据此生成 `src/services/ai-builder-desk-backend/`。后端接口变更后需重新导出（见第八节流程） | ✅ |
| `md-raw-loader.cjs` | utoopack 自定义加载器：把 `.md` 文件导入为字符串。**欢迎页渲染本文档依赖它** | ✅ |

## 三、src/ — 应用源码

### 约定文件（Umi 自动识别）

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `app.tsx` | 运行时配置：`getInitialState`（登录态获取、失效跳登录）、ProLayout 运行时配置（菜单渲染、头像、页脚）、`request` 的 baseURL（空串：开发经代理同源，后端独立部署时再按环境配置） | ✅ |
| `access.ts` | 权限定义：`canAdmin = currentUser.access === 'admin'` | ✅ |
| `global.tsx` | 全局副作用入口，目前导入 Tailwind | ✅ |
| `global.less` | 全局样式（umi 自动加载）：AlibabaSans 字体、html/body 基础样式 | ✅ |
| `loading.tsx` | 路由懒加载时的骨架屏 | ✅ |
| `requestErrorConfig.ts` | **统一包络预处理收口点**：响应拦截器按 `code !== 0` 抛 BizError；errorHandler 分流（40100 清 token 跳登录、其余 toast message）+ 请求拦截器附加 `Authorization: Bearer`。需要自行处理错误的调用传 `skipErrorHandler: true` | ✅ |
| `typings.d.ts` | 静态资源模块声明（`*.md`/`*.css`…）与 `__APP_VERSION__` 等全局常量类型 | ✅ |

### pages/ — 页面

| 路径 | 功能 | 必要性 |
| --- | --- | --- |
| `welcome/` | 首页：信息卡 + 渲染本文档（XMarkdown + highlight.js） | 📦 可替换为业务首页 |
| `user/login/` | 登录页（Helmet 标题、登录后重定向；底部含注册入口，「忘记密码」跳重置页） | ✅ |
| `user/register/` | 注册页（LoginForm 骨架，40901 内联 Alert，成功跳登录页不自动登录） | ✅ |
| `user/forgot-password/` | 忘记密码页（用户名+注册邮箱直改，40402 内联 Alert，成功清 token 跳登录页） | ✅ |
| `account/settings/` | 个人设置（头像下拉入口，`hideInMenu`；资料更新 + 改密，40001 内联提示） | ✅ |
| `cases/library/` | 用例库管理：ProTable 列表 + 启停/删除 + `LibraryForm` 新建编辑 + `MembersModal` 成员全量覆盖；跳转工作台 | ✅ |
| `cases/workbench/` | 用例工作台：三栏布局——`tree.ts` 目录树工具 + `DirectoryForm` 目录 CRUD/同层排序 + 用例 ProTable + `CaseForm` 动态步骤（0~30）+ 详情 Drawer；`library_id` 走 URL query | ✅ |
| `system/constants/` | 常量数据管理：ProTable 分页平铺 CRUD（通用字典维护，全业务维度） | ✅ |
| `system/group/` | 组织管理：树形 ProTable（复用常量接口，固定 business_code=GROUP；TreeSelect 选父、上移/下移排序=相邻 sort∓1、删除须停用且无子节点） | ✅ |
| `exception/404/` | 404 兜底页（路由 catch-all 指向） | ✅ |

### components/ — 公共组件

| 组件 | 功能 | 必要性 |
| --- | --- | --- |
| `ErrorBoundary/` | 全局错误边界（rootContainer 与 ProLayout 双挂载），chunk 加载失败时给中文提示 | ✅ |
| `HeaderDropdown/` | 头部下拉菜单容器 | ✅ Avatar/Version 依赖 |
| `RightContent/AvatarDropdown.tsx` | 右上角头像菜单（含退出登录） | ✅ |
| `RightContent/index.tsx` | `DocLink` 头部文档外链图标（脚手架宣传位，可删）；`style.ts` 为样式 | 📦/✅ |
| `Footer/` | 页脚 | 📦 可换成自己的 |
| `OfflineBanner/` | 浏览器断网全局提示条 | 🔧 |
| `index.ts` | 组件统一出口（barrel） | ✅ |

### services/ — API 服务层

| 路径 | 功能 | 必要性 |
| --- | --- | --- |
| `services/ai-builder-desk-backend/` | `npm run openapi` 自动生成（user.ts / constant.ts / caseLibrary.ts / caseDirectory.ts / testCase.ts / health.ts + index.ts / typings.d.ts，按后端 `tags` 分文件、`operation_id` 定函数名）。**禁止手改**，目录名由 `config.ts` 的 `openAPI.projectName` 指定，语义为"调用的后端" | ✅ |

### 测试文件（与源码同目录）

`src/token.test.ts`、`src/requestErrorConfig.test.ts`（示例页测试已随页面删除）✅

## 四、public/ — 静态资源（构建时原样拷贝）

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `favicon.ico` | 站点图标 | ✅ |
| `logo.svg` | 登录页 Logo | ✅ |
| `scripts/loading.js` | 首屏白屏占位动画（`config.ts` head 注入，早于 React 挂载执行） | ✅ |

## 五、tests/ — 测试基础设施

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `setupTests.ts` | vitest 全局 setup：localStorage / Worker / MessageChannel / matchMedia / ResizeObserver 等 browser API mock | ✅ |

## 六、工程化目录

| 目录 | 功能 | 必要性 |
| --- | --- | --- |
| `.github/workflows/ci.yml` | push / PR 时跑 Biome lint + tsc（Node 22），推 GitHub 后生效 | 🔧 |
| `.github/dependabot.yml` | npm 依赖日检 + GitHub Actions 周检，自动提升级 PR | 🔧 |
| `.husky/pre-commit` | 提交前触发 lint-staged（Biome 检查暂存文件） | 🔧 |
| `.husky/commit-msg` | 提交信息校验（commitlint） | 🔧 |
| `.claude/skills/antd/` | Claude Code 技能：`npx antd info <Component>` 查组件 API（写 antd 代码前必查） | 🔧 |
| `.claude/skills/pro-upgrade/` | Claude Code 技能：`/pro-upgrade` 对比最新脚手架并辅助升级 | 🔧 |
| `docs/cheatsheet.md` | 本文档 | ✅ |

## 七、生成物（不入库，可随时删除重建）

| 目录 | 说明 |
| --- | --- |
| `node_modules/` | 依赖安装目录，`npm install` 重建 |
| `dist/` | 构建产物，`npm run build` 重建 |
| `src/.umi/` | Umi 临时生成代码。**dev server 行为异常时删除它并重启** |
| `.turbopack/` | utoopack 持久化缓存。进程被强杀后可能损坏（报 `PersistedCode::to_code was canceled`），删除后重启会全量重建 |

## 八、FastAPI 后端接入与 OpenAPI 契约链路

已接入 `../ai-builder-desk-backend`（FastAPI，端口 **8002**，SQLite 存储，无预置账号、经注册创建）：

- ✅ `config/proxy.ts`：dev 代理 `/api/**` → `http://localhost:8002`
- ✅ token 鉴权闭环：登录页存 `localStorage` → `requestErrorConfig.ts` 拦截器附加 `Authorization: Bearer` → 退出登录清理
- ✅ `mock/` 目录与 `dev`/`start:*` 系列冗余脚本已删除，`npm start` 即连后端
- ✅ rule 演示接口已整体移除，替换为常量数据管理 `GET/POST /api/constants`、`PUT/DELETE /api/constants/{id}`、`GET /api/constants/tree`、`POST /api/constants/convert`（查询无权限限制，写操作仅创建人/系统管理员）
- ✅ 测试用例管理：`/cases/library`（库 CRUD + 成员配置）与 `/cases/workbench`（目录树 + 用例列表 + 详情）两个页面；库成员 admin/viewer 与系统 admin 的权限判定全在后端（`case_permission.py`），前端不重复做权限点；成员用户名手输，后端校验存在性
- ✅ 统一响应包络（方案 B）：所有响应恒 HTTP 200 + `{code, message, data}`，`code !== 0` 即业务错误；错误码与后端 `app/exceptions.py` 对齐（40100 未登录、40101 登录失败、40300/40310 权限不足、40410~40412 用例模块资源不存在、40902 同父 key 重复、40910~40915 用例模块冲突、42200 参数校验…）
- ✅ 前端预处理收口：响应拦截器抛 BizError → errorHandler 按码分流（40100 清凭证跳登录页、其余 toast）；登录页 40101 内联展示（`skipErrorHandler: true`）
- ✅ 契约驱动闭环：FastAPI `/openapi.json` 快照 → `config/oneapi.json` → `npm run openapi` → `src/services/ai-builder-desk-backend/`，页面零手写请求代码
- ✅ `package.json` 的 `name` 已改为 `ai-builder-desk-web`；服务层目录名经 `config.ts` 的 `openAPI.projectName` 显式指定为 `ai-builder-desk-backend`

**后端接口变更后的同步流程**（契约唯一真相源在后端）：

```bash
# 1. 后端改完 schemas.py / 路由后，导出契约快照
curl -s http://127.0.0.1:8002/openapi.json > config/oneapi.json
# 2. 重新生成服务层（旧目录会被清空重建）
npm run openapi
# 3. 按编译报错适配页面调用，跑 npm run lint + vitest 验证
```

遗留事项（可选）：

1. `welcome/` 仍为脚手架示例首页，替换为业务首页时连带 `docs/cheatsheet.md` 与 `config/md-raw-loader.cjs` 一并处理

## 九、日常开发约定（红线）

- **禁止手改 `src/services/ai-builder-desk-backend/`** —— 自动生成物。契约变更走第八节流程（后端导出快照 → `npm run openapi` → 适配页面），不要绕过生成器直接改文件
- **写 antd 代码前先 `npx antd info <Component>`** —— 不要凭记忆猜 API
- **提交前**：`npm run lint` 与 `npx antd lint ./src` 零错误；Conventional Commits 格式；**Node 22 下提交**
- **样式优先级**：Tailwind（布局）→ antd-style（主题 token）→ CSS Modules → Less（仅遗留全局）
- **文案直接写中文** —— 本项目已移除国际化，不要重新引入 `formatMessage` / `src/locales`
