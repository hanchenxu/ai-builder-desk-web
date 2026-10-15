# explorer-web 工程结构速查表

> 本文档分析工程内**每个目录与文件的功能及存在必要性**，同时渲染在欢迎页。
> 技术栈：React 19 · antd 6 · Umi Max 4 · utoopack（Turbopack）· Tailwind CSS v4 · Biome · vitest
> 环境要求：**Node ≥ 22**（`.nvmrc` 已声明）。启动：`npm start`（端口 8000），Mock 登录账号 `admin` / `ant.design`

**必要性图例**

| 标记 | 含义 |
| --- | --- |
| ✅ 必要 | 框架运行 / 构建 / 测试必需，删除即坏 |
| 🔧 工程基建 | 质量与效率工具，建议保留 |
| 📦 示例参考 | 脚手架演示代码，正式开发时可删可换 |
| ⚠️ 待调整 | 接入 FastAPI 后端时需要修改 |

## 目录总览

```
explorer-web/
├── config/           构建与运行配置
├── docs/             项目文档（本文档）
├── mock/             开发期 Mock 接口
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
| `README.md` | 项目说明（当前为脚手架原版内容，可改写为业务说明） | 📦 |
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
| `npm start` | 启动开发服务器（UMI_ENV=dev，带 Mock，端口 8000） |
| `npm run dev` | 不带 Mock 启动 |
| `npm run build` | 构建生产产物（utoopack） |
| `npm run preview:build` | 构建并本地预览 |
| `npm run lint` | Biome lint + tsc 类型检查 |
| `npm run biome` | Biome 自动修复 |
| `npm run tsc` | 仅类型检查 |
| `npm test` / `test:coverage` | 运行测试 / 覆盖率 |
| `npm run openapi` | 按 `config/oneapi.json` 生成 API 代码到 `src/services/` |
| `npm run doctor` | react-doctor 代码体检 |
| `npm run analyze` | 构建产物体积分析 |

> ⚠️ **提交代码前先 `nvm use 22`**：lint-staged 需要 Node ≥ 20，默认 Node 18 会让 pre-commit 钩子崩溃。

## 二、config/ — 构建与运行配置

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `config.ts` | defineConfig 主配置：mock、openAPI、tailwindcss、utoopack（含 `.md` 加载规则）、exportStatic 静态化、define 注入版本号 | ✅ |
| `routes.ts` | 声明式路由表。`name` 即菜单中文文案，`access` 字段控制菜单可见性，`layout: false` 的路由脱离 ProLayout | ✅ |
| `defaultSettings.ts` | ProLayout 布局设置：`layout: 'mix'` + `splitMenus: true` —— 顶部横向一级菜单、左侧二级菜单的关键配置 | ✅ |
| `proxy.ts` | 开发环境代理。test 环境已预留 FastAPI 地址占位（`localhost:8001`，TODO） | ⚠️ |
| `oneapi.json` | OpenAPI 契约，`npm run openapi` 据此生成 `src/services/ant-design-pro/` | ⚠️ 接 FastAPI 后替换为自己的契约 |
| `md-raw-loader.cjs` | utoopack 自定义加载器：把 `.md` 文件导入为字符串。**欢迎页渲染本文档依赖它** | ✅ |

## 三、src/ — 应用源码

### 约定文件（Umi 自动识别）

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `app.tsx` | 运行时配置：`getInitialState`（登录态获取、失效跳登录）、ProLayout 运行时配置（菜单渲染、头像、页脚、SettingDrawer）、`request` 的 baseURL（**当前为空 + TODO，接 FastAPI 后配置**） | ✅ |
| `access.ts` | 权限定义：`canAdmin = currentUser.access === 'admin'` | ✅ |
| `global.tsx` | 全局副作用入口，目前导入 Tailwind | ✅ |
| `global.less` | 全局样式（umi 自动加载）：AlibabaSans 字体、html/body 基础样式 | ✅ |
| `loading.tsx` | 路由懒加载时的骨架屏 | ✅ |
| `requestErrorConfig.ts` | 统一请求错误处理：登录失效跳转、网络/超时/业务错误中文提示 | ✅ |
| `typings.d.ts` | 静态资源模块声明（`*.md`/`*.css`…）与 `__APP_VERSION__` 等全局常量类型 | ✅ |

### pages/ — 页面

| 路径 | 功能 | 必要性 |
| --- | --- | --- |
| `Welcome.tsx` + 两个 css | 首页：信息卡 + 渲染本文档（XMarkdown + highlight.js） | 📦 可替换为业务首页 |
| `Admin.tsx` | 权限示例页（`access: canAdmin`），同时演示左侧二级菜单 | 📦 参考完可删 |
| `table-list/` | ProTable 标准参考：查询表格 + 新建/编辑弹窗，`index.test.tsx` 附测试 | 📦 参考完可删 |
| `user/login/` | 登录页（Helmet 标题、登录后重定向） | ✅ |
| `exception/404/` | 404 兜底页（路由 catch-all 指向） | ✅ |

### components/ — 公共组件

| 组件 | 功能 | 必要性 |
| --- | --- | --- |
| `ErrorBoundary/` | 全局错误边界（rootContainer 与 ProLayout 双挂载），chunk 加载失败时给中文提示 | ✅ |
| `HeaderDropdown/` | 头部下拉菜单容器 | ✅ Avatar/Version 依赖 |
| `RightContent/AvatarDropdown.tsx` | 右上角头像菜单（含退出登录） | ✅ |
| `RightContent/DocLink.tsx` | 头部文档外链图标（脚手架宣传位） | 📦 可删 |
| `RightContent/VersionDropdown.tsx` | 头部版本切换下拉（宣传位） | 📦 可删 |
| `Footer/` | 页脚 | 📦 可换成自己的 |
| `OfflineBanner/` | 浏览器断网全局提示条 | 🔧 |
| `index.ts` | 组件统一出口（barrel） | ✅ |

### services/ — API 服务层

| 路径 | 功能 | 必要性 |
| --- | --- | --- |
| `services/ant-design-pro/` | `npm run openapi` 自动生成（api.ts / login.ts / typings.d.ts）。**禁止手改**；其中 notices 等端点已无页面使用 | ⚠️ 接 FastAPI 后用新契约重新生成 |

### 测试文件（与源码同目录）

`access.test.ts`、`app.test.tsx`、`requestErrorConfig.test.ts`、`table-list/index.test.tsx` —— 共 4 个文件 32 个用例 ✅

## 四、mock/ — 开发期 Mock

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `user.ts` | 登录 / 当前用户 / 登出，及 401/403/404/500 错误模拟端点 | ✅ 开发期 |
| `listTableList.ts` | `/api/rule` 表格 CRUD（table-list 页数据源） | ✅ 开发期 |
| `utils.ts` | 公共数据：defaultUser、waitTime | ✅ 开发期 |

> 整体定位：接入 FastAPI 后按接口逐个退役 ⚠️。页面级 Mock 放 `src/pages/**/_mock.ts`，Umi 自动注册。

## 五、public/ — 静态资源（构建时原样拷贝）

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `favicon.ico` | 站点图标 | ✅ |
| `logo.svg` | 登录页 Logo | ✅ |
| `scripts/loading.js` | 首屏白屏占位动画（`config.ts` head 注入，早于 React 挂载执行） | ✅ |

## 六、tests/ — 测试基础设施

| 文件 | 功能 | 必要性 |
| --- | --- | --- |
| `setupTests.ts` | vitest 全局 setup：localStorage / Worker / MessageChannel / matchMedia / ResizeObserver 等 browser API mock | ✅ |

## 七、工程化目录

| 目录 | 功能 | 必要性 |
| --- | --- | --- |
| `.github/workflows/ci.yml` | push / PR 时跑 Biome lint + tsc（Node 22），推 GitHub 后生效 | 🔧 |
| `.github/dependabot.yml` | npm 依赖日检 + GitHub Actions 周检，自动提升级 PR | 🔧 |
| `.husky/pre-commit` | 提交前触发 lint-staged（Biome 检查暂存文件） | 🔧 |
| `.husky/commit-msg` | 提交信息校验（commitlint） | 🔧 |
| `.claude/skills/antd/` | Claude Code 技能：`npx antd info <Component>` 查组件 API（写 antd 代码前必查） | 🔧 |
| `.claude/skills/pro-upgrade/` | Claude Code 技能：`/pro-upgrade` 对比最新脚手架并辅助升级 | 🔧 |
| `docs/cheatsheet.md` | 本文档 | ✅ |

## 八、生成物（不入库，可随时删除重建）

| 目录 | 说明 |
| --- | --- |
| `node_modules/` | 依赖安装目录，`npm install` 重建 |
| `dist/` | 构建产物，`npm run build` 重建 |
| `src/.umi/` | Umi 临时生成代码。**dev server 行为异常时删除它并重启** |
| `.turbopack/` | utoopack 持久化缓存。进程被强杀后可能损坏（报 `PersistedCode::to_code was canceled`），删除后重启会全量重建 |

## 九、接入 FastAPI 后端前的待办清单

1. **`config/oneapi.json`** —— 替换为 FastAPI 的 OpenAPI 契约（FastAPI 自带 `/openapi.json`），然后 `npm run openapi` 重新生成 `src/services/`
2. **`src/app.tsx`** —— 配置 `request.baseURL`（当前为空字符串 + TODO）
3. **`config/proxy.ts`** —— 取消 dev 代理注释，指向本地 FastAPI（占位 `http://localhost:8001`）
4. **`mock/`** —— 后端接口就绪后按页面逐个退役
5. （可选）删除示例页：`Admin.tsx`、`table-list/`；`Welcome` 替换为业务首页（连带 `docs/cheatsheet.md` 与 `config/md-raw-loader.cjs` 一并处理）
6. （可选）`README.md` 改写为业务项目说明

## 十、日常开发约定（红线）

- **禁止手改 `src/services/ant-design-pro/`** —— 自动生成，改契约后重新生成
- **写 antd 代码前先 `npx antd info <Component>`** —— 不要凭记忆猜 API
- **提交前**：`npm run lint` 与 `npx antd lint ./src` 零错误；Conventional Commits 格式；**Node 22 下提交**
- **样式优先级**：Tailwind（布局）→ antd-style（主题 token）→ CSS Modules → Less（仅遗留全局）
- **文案直接写中文** —— 本项目已移除国际化，不要重新引入 `formatMessage` / `src/locales`
