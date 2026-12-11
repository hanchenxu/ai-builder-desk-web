/**
 * 登录凭证存取：登录页「自动登录」勾选与否决定存储位置。
 *
 * - 勾选 → localStorage：关浏览器仍在，重开即自动登录
 * - 不勾 → sessionStorage：随浏览器会话存活，关浏览器即失效
 *
 * 读/清不区分位置（两处都查/都清），消费方无需感知用户当时的勾选。
 */
const KEY = 'token';

export function saveToken(token: string, remember: boolean): void {
  clearToken(); // 先清两处，避免切换勾选状态时留下旧凭证
  (remember ? localStorage : sessionStorage).setItem(KEY, token);
}

export function getToken(): string | null {
  return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
}

export function clearToken(): void {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}
