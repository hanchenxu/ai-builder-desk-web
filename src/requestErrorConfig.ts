import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';
import { clearToken, getToken } from '@/token';
import { getMessage } from './messageBridge';

// 与后端约定的统一响应包络（方案 B）：HTTP 恒 200，code 非 0 即业务错误
interface ApiEnvelope {
  code: number;
  message: string;
  data?: unknown;
}

// 业务错误码（与 ai-builder-desk-backend/app/exceptions.py 对齐）
export const ErrorCode = {
  PASSWORD_INCORRECT: 40001, // 修改密码时旧密码错误（设置页内联展示）
  UNAUTHENTICATED: 40100, // 未登录 / token 失效
  RESET_INFO_MISMATCH: 40402, // 忘记密码：用户名与邮箱不匹配（忘记密码页内联展示）
  USERNAME_EXISTS: 40901, // 注册用户名已存在（注册页内联展示）

  // 测试用例管理（与 ai-builder-desk-backend/app/exceptions.py 对齐）
  LIBRARY_FORBIDDEN: 40310, // 对用例库无写权限
  CASE_LIBRARY_NOT_FOUND: 40410, // 用例库不存在/已删除
  CASE_DIRECTORY_NOT_FOUND: 40411, // 目录不存在/父节点跨库或无效
  TEST_CASE_NOT_FOUND: 40412, // 用例不存在/已删除
  LIBRARY_CODE_EXISTS: 40910, // 用例库 code 重复
  DIRECTORY_NAME_EXISTS: 40911, // 同库同父下目录名重复
  TEST_CASE_CODE_EXISTS: 40912, // 同库下 case_code 重复
  DIRECTORY_NOT_EMPTY: 40913, // 目录有子节点或用例，禁止删除
  LIBRARY_NOT_EMPTY: 40914, // 库内有目录或用例，禁止删除
  MEMBER_ADMIN_REQUIRED: 40915, // 成员列表至少保留一名 admin
} as const;

/**
 * @name 错误处理
 * 方案 B 收口点：响应拦截器按包络 code 抛错，errorHandler 统一处置。
 * 需要自行处理错误的调用方（如登录页内联提示）传 skipErrorHandler: true。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const errorConfig: RequestConfig = {
  errorConfig: {
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;

      // 响应拦截器按包络 code 抛出的业务错误
      if (error?.name === 'BizError') {
        const info = error.info ?? {};
        if (info.code === ErrorCode.UNAUTHENTICATED) {
          // 会话失效：清理凭证回登录页（带 redirect，整页刷新重置状态）
          clearToken();
          const { pathname, search, hash } = window.location;
          if (pathname !== '/user/login') {
            window.location.href = `/user/login?redirect=${encodeURIComponent(
              pathname + search + hash,
            )}`;
          }
          return;
        }
        getMessage().error(info.message || '请求失败，请重试');
        return;
      }

      if (error.response) {
        // 后端契约恒 200，走到这里的是网关/代理层的 HTTP 错误
        getMessage().error(
          `服务异常（HTTP ${error.response.status}），请重试。`,
        );
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        getMessage().error('网络不可用，请检查网络连接后重试。');
      } else if (error.request) {
        getMessage().error('服务无响应，请重试。');
      } else {
        getMessage().error('请求错误，请重试。');
      }
    },
  },

  // 请求拦截器
  requestInterceptors: [
    (config: RequestOptions) => {
      // 为请求附加 FastAPI 后端的登录凭证（登录页按「自动登录」写入
      // localStorage 或 sessionStorage，见 src/token.ts）
      const token = getToken();
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
      return config;
    },
  ],

  // 响应拦截器
  responseInterceptors: [
    // 方案 B 核心预处理：包络 code 非 0 → 抛 BizError 交 errorHandler 收口
    (response) => {
      const body = response.data as ApiEnvelope | undefined;
      if (body && typeof body.code === 'number' && body.code !== 0) {
        const error: any = new Error(body.message);
        error.name = 'BizError';
        error.info = {
          code: body.code,
          message: body.message,
          data: body.data,
        };
        throw error;
      }
      return response;
    },
  ],
};
