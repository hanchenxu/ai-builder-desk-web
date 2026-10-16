// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** Current User GET /api/currentUser */
export async function currentUser(options?: { [key: string]: any }) {
  return request<API.CurrentUserResponse>("/api/currentUser", {
    method: "GET",
    ...(options || {}),
  });
}

/** Login POST /api/login/account */
export async function login(
  body: API.LoginParams,
  options?: { [key: string]: any }
) {
  return request<API.LoginResponse>("/api/login/account", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Captcha 演示验证码；前端只做真值判断，展示文案写死了 1234。 GET /api/login/captcha */
export async function getFakeCaptcha(options?: { [key: string]: any }) {
  return request<API.CaptchaResponse>("/api/login/captcha", {
    method: "GET",
    ...(options || {}),
  });
}

/** Out Login POST /api/login/outLogin */
export async function outLogin(options?: { [key: string]: any }) {
  return request<API.OutLoginResponse>("/api/login/outLogin", {
    method: "POST",
    ...(options || {}),
  });
}
