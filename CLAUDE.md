# CLAUDE.md

## Project

Ant Design Pro — React enterprise boilerplate on Umi Max v4, antd v6, ProComponents v3.

## Commands

`npm start` (dev, port 8000, `/api/**` proxied to the FastAPI backend on 8002), `npm run build` (utoopack), `npm run lint` (Biome+tsc), `npm run test` (vitest), `npx antd lint ./src` (antd-specific checks).

Other: `npm run openapi` (regenerate `src/services/ai-builder-desk-backend/` from the OpenAPI snapshot in `config/oneapi.json`), `npm run biome` (auto-fix), `npm run tsc` (type-check only).

## Critical Rules

- **Never hand-edit `src/services/ai-builder-desk-backend/`** — auto-generated from `config/oneapi.json` (snapshot of the FastAPI backend's `/openapi.json`; directory name set via `openAPI.projectName` in `config/config.ts`). Contract changes: export the snapshot → `npm run openapi` → adapt pages to compile errors
- **Biome only** — no ESLint, no Prettier. Both `npm run lint` and `npx antd lint ./src` must pass before commit
- **Always `npx antd info <Component>` before writing antd code** — don't guess APIs from memory
- **Conventional commits** required (commitlint enforced)
- **TypeScript strict** · **Node ≥ 22** · **`package-lock.json`** (not yarn/pnpm)
- **`.umi` dir is auto-generated** — delete `src/.umi` and restart if dev server acts up

## Architecture Essentials

**Config**: `config/config.ts` (defineConfig), `config/routes.ts` (declarative routes). Route `name` is the Chinese menu label; `access` field gates visibility.

**Convention files** (`src/`): `app.tsx` (runtime config + `getInitialState`), `access.ts` (permissions), `global.tsx` (side effects), `loading.tsx`, `typings.d.ts`.

**Auth**: token-based against the FastAPI backend. Login page stores the token via `src/token.ts` (autoLogin checked → `localStorage`, unchecked → `sessionStorage`); `src/requestErrorConfig.ts` interceptor attaches `Authorization: Bearer`; logout (AvatarDropdown) clears it. `getInitialState()` → `GET /api/currentUser` — **pages that must render logged-out (login/register/forgot-password) are skipped in its skip-list in `src/app.tsx`; adding a new auth page means adding it there**. Register (`/user/register`) and forgot-password (`/user/forgot-password`) pages live under `src/pages/user/`; both reuse the LoginForm skeleton, submit via `skipErrorHandler` + inline Alert for business errors (40901 username-exists, 40402 reset-info-mismatch — inline by their pages, same pattern as 40101 on login), and redirect to `/user/login` via full `window.location.href` on success (no auto-login / token cleared respectively). **Unified envelope (方案 B)**: every response is HTTP 200 + `{code, message, data}`; the response interceptor throws `BizError` when `code !== 0`, and `errorHandler` dispatches by code (40100 → clear token + redirect login; 40001 old-password-wrong handled inline by the settings page via `skipErrorHandler`; others → toast). Callers that handle errors themselves pass `skipErrorHandler: true`. Error codes live in `../ai-builder-desk-backend/app/exceptions.py` (mirrored in the exported `ErrorCode` const in `src/requestErrorConfig.ts`) — keep both ends in sync. No seeded accounts — registration is the only account entry point (new users get access "user"; admin is granted manually via sqlite, see backend README). Mobile-code login tab is kept but non-functional: its mock behavior logged in as the now-deleted seeded admin, so it always fails 40101.

**Test cases**: routes `/cases/library` (library CRUD + members modal) and `/cases/workbench` (three-pane: directory tree / case table / detail Drawer) under the Chinese menu group 测试用例; `library_id` travels via URL query. Pages live in `src/pages/cases/` with local components (`LibraryForm`, `MembersModal`, `DirectoryForm`, `CaseForm`) and tree helpers (`workbench/tree.ts`: flattenTree/toTreeSelectData/findNode). Services come from generated `caseLibrary.ts`/`caseDirectory.ts`/`testCase.ts` — never hand-edit. No new `access` keys: backend filters visible libraries by membership and any logged-in user may create a library; library roles are admin (write) / viewer (read-only), system admin bypasses membership. `CaseForm` uses `ProFormList` for 0–30 steps (`step_no` 1–30 server-side); members are entered manually because the backend has no user-list endpoint.

**State**: `useModel('filename')` for global hooks (`src/models/`). `useModel('@@initialState')` for currentUser/settings. ProTable `request` prop for most data loading. `@tanstack/react-query` for complex server state.

**Styling priority**: Tailwind CSS v4 (layout) → antd-style v4 / `createStyles` (theme tokens) → CSS Modules → Less (legacy only).

**Request**: built-in `request` from `@umijs/max`, configured in `src/requestErrorConfig.ts`. Per-page `service.ts` for non-generated APIs.

**i18n**: removed — all copy is hardcoded Chinese. Write Chinese text directly; do not reintroduce `formatMessage`/`src/locales`.

**Backend**: `../ai-builder-desk-backend` (FastAPI, port 8002, SQLite storage, own CLAUDE.md). Dev wiring: `config/proxy.ts` proxies `/api/**` → `http://localhost:8002`. Port 8001 is unavailable — utoopack uses it internally while the dev server runs on 8000.

## AI Skills

This project ships with two built-in Claude Code Skills (`.claude/skills/`). If you already have these skills in your project, no installation is needed — just run them directly. To update to the latest skill definitions, run `npx skills add ant-design/ant-design-pro`.

### `/pro-upgrade` — Project Upgrade

Run `/pro-upgrade` in Claude Code to auto-upgrade the project to the latest Ant Design Pro version. It diffs the latest template against this project and merges framework changes while preserving business code. Works for any version gap (v5→v6, v6.x→latest, etc.).

### `/antd` — Ant Design CLI

Run `/antd` in Claude Code for any antd-related work. It provides access to `@ant-design/cli` with offline metadata for antd v3/v4/v5/v6. Key commands:

- `npx antd info <Component>` — look up props/API before writing code (mandatory)
- `npx antd lint ./src` — check for deprecated or problematic usage (must pass before commit)
- `npx antd demo <Component> <demo>` — get working code examples
- `npx antd migrate <from> <to>` — migration checklist between major versions

## Page Co-location

Each page dir: `index.tsx`, optional `service.ts`, `_mock.ts`, `data.d.ts`, style files. Keep page-specific code with the page.

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---