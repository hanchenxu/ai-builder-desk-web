import { message } from 'antd';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { errorConfig } from './requestErrorConfig';
import { clearToken } from './token';

vi.mock('antd', () => ({
  message: {
    error: vi.fn(),
    warning: vi.fn(),
  },
}));

type InterceptorResponse = { data?: unknown };

describe('requestErrorConfig', () => {
  // biome-ignore lint/style/noNonNullAssertion: config handlers are always defined
  const errorHandler = errorConfig.errorConfig!.errorHandler!;
  // biome-ignore lint/style/noNonNullAssertion: interceptors are always defined
  const responseInterceptors = errorConfig.responseInterceptors!;
  const responseInterceptor = responseInterceptors[0] as unknown as (
    response: InterceptorResponse,
  ) => InterceptorResponse;
  // biome-ignore lint/style/noNonNullAssertion: interceptors are always defined
  const requestInterceptor = errorConfig.requestInterceptors![0] as (config: {
    headers?: Record<string, string>;
  }) => { headers?: Record<string, string> };

  beforeEach(() => {
    vi.clearAllMocks();
    clearToken();
  });

  describe('responseInterceptor（包络预处理）', () => {
    it('code 非 0 时抛出 BizError 并携带 code/message/data', () => {
      expect.assertions(4);
      try {
        responseInterceptor({
          data: { code: 40401, message: '规则 999 不存在', data: null },
        });
      } catch (error: any) {
        expect(error.name).toBe('BizError');
        expect(error.info.code).toBe(40401);
        expect(error.info.message).toBe('规则 999 不存在');
        expect(error.info.data).toBeNull();
      }
    });

    it('code 为 0 时原样放行', () => {
      const response = { data: { code: 0, message: 'ok', data: { id: 1 } } };
      expect(responseInterceptor(response)).toBe(response);
    });

    it('非包络结构（无 code 字段）原样放行', () => {
      const response = { data: { arbitrary: 'shape' } };
      expect(responseInterceptor(response)).toBe(response);
    });
  });

  describe('errorHandler', () => {
    it('skipErrorHandler 时重新抛出由调用方处理', () => {
      const error = new Error('login failed');
      expect(() => {
        errorHandler(error, { skipErrorHandler: true });
      }).toThrow('login failed');
    });

    it('40100 清理 token 并跳转登录页（带 redirect）', () => {
      localStorage.setItem('token', 'stale-token');
      const error: any = new Error('请先登录');
      error.name = 'BizError';
      error.info = { code: 40100, message: '请先登录', data: null };

      errorHandler(error, {});

      expect(localStorage.getItem('token')).toBeNull();
      expect(window.location.href).toContain('/user/login?redirect=');
      expect(message.error).not.toHaveBeenCalled();
    });

    it('其他业务码 toast message', () => {
      const error: any = new Error('规则 999 不存在');
      error.name = 'BizError';
      error.info = { code: 40401, message: '规则 999 不存在', data: null };

      errorHandler(error, {});

      expect(message.error).toHaveBeenCalledWith('规则 999 不存在');
    });

    it('message 缺失时使用兜底文案', () => {
      const error: any = new Error('');
      error.name = 'BizError';
      error.info = { code: 50000, message: '', data: null };

      errorHandler(error, {});

      expect(message.error).toHaveBeenCalledWith('请求失败，请重试');
    });

    it('网关层 HTTP 错误提示状态码', () => {
      const error: any = new Error('Bad Gateway');
      error.response = { status: 502 };

      errorHandler(error, {});

      expect(message.error).toHaveBeenCalledWith(
        '服务异常（HTTP 502），请重试。',
      );
    });

    it('断网时给出中文提示', () => {
      const error: any = new Error('Network error');
      error.request = {};
      const originalOnLine = navigator.onLine;
      Object.defineProperty(navigator, 'onLine', {
        writable: true,
        value: false,
      });

      try {
        errorHandler(error, {});
        expect(message.error).toHaveBeenCalledWith(
          '网络不可用，请检查网络连接后重试。',
        );
      } finally {
        Object.defineProperty(navigator, 'onLine', {
          writable: true,
          value: originalOnLine,
        });
      }
    });

    it('未知错误走兜底提示', () => {
      errorHandler(new Error('whatever'), {});
      expect(message.error).toHaveBeenCalledWith('请求错误，请重试。');
    });
  });

  describe('requestInterceptors（token 附加）', () => {
    it('localStorage 有 token 时附加 Authorization 头', () => {
      localStorage.setItem('token', 'abc123');
      const result = requestInterceptor({ headers: {} });
      expect(result.headers?.Authorization).toBe('Bearer abc123');
    });

    it('sessionStorage 有 token 时也附加 Authorization 头', () => {
      sessionStorage.setItem('token', 'sess-token');
      const result = requestInterceptor({ headers: {} });
      expect(result.headers?.Authorization).toBe('Bearer sess-token');
    });

    it('无 token 时不附加 Authorization 头', () => {
      const result = requestInterceptor({ headers: {} });
      expect(result.headers?.Authorization).toBeUndefined();
    });
  });
});
