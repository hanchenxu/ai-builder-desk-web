import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';
import { message } from 'antd';

// 与后端约定的统一响应包络（方案 B）：HTTP 恒 200，code 非 0 即业务错误
interface ApiEnvelope {
  code: number;
  message: string;
  data?: unknown;
}

// 业务错误码（与 explorer-backend/app/exceptions.py 对齐）
const ErrorCode = {
  UNAUTHENTICATED: 40100, // 未登录 / token 失效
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
          localStorage.removeItem('token');
          const { pathname, search, hash } = window.location;
          if (pathname !== '/user/login') {
            window.location.href = `/user/login?redirect=${encodeURIComponent(
              pathname + search + hash,
            )}`;
          }
          return;
        }
        message.error(info.message || '请求失败，请重试');
        return;
      }

      if (error.response) {
        // 后端契约恒 200，走到这里的是网关/代理层的 HTTP 错误
        message.error(`服务异常（HTTP ${error.response.status}），请重试。`);
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        message.error('网络不可用，请检查网络连接后重试。');
      } else if (error.request) {
        message.error('服务无响应，请重试。');
      } else {
        message.error('请求错误，请重试。');
      }
    },
  },

  // 请求拦截器
  requestInterceptors: [
    (config: RequestOptions) => {
      // 为请求附加 FastAPI 后端的登录凭证（登录页写入 localStorage）
      const token = localStorage.getItem('token');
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
