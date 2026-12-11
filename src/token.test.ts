import { beforeEach, describe, expect, it } from 'vitest';
import { clearToken, getToken, saveToken } from './token';

describe('token 存取（自动登录勾选语义）', () => {
  beforeEach(() => {
    clearToken();
  });

  it('勾选自动登录（remember=true）存 localStorage', () => {
    saveToken('persist-token', true);
    expect(localStorage.getItem('token')).toBe('persist-token');
    expect(sessionStorage.getItem('token')).toBeNull();
    expect(getToken()).toBe('persist-token');
  });

  it('不勾自动登录（remember=false）存 sessionStorage', () => {
    saveToken('session-token', false);
    expect(sessionStorage.getItem('token')).toBe('session-token');
    expect(localStorage.getItem('token')).toBeNull();
    expect(getToken()).toBe('session-token');
  });

  it('切换勾选状态时旧凭证被清掉，不残留', () => {
    saveToken('old-token', true);
    saveToken('new-token', false);
    expect(localStorage.getItem('token')).toBeNull();
    expect(getToken()).toBe('new-token');
  });

  it('clearToken 同时清两处存储', () => {
    localStorage.setItem('token', 'a');
    sessionStorage.setItem('token', 'b');
    clearToken();
    expect(getToken()).toBeNull();
  });
});
