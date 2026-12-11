// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** Update Account Password 个人设置-安全设置：修改密码并吊销该用户全部会话（需重新登录）。 PUT /api/account/password */
export async function updateAccountPassword(
  body: API.AccountPasswordBody,
  options?: { [key: string]: any }
) {
  return request<API.EmptyResponse>("/api/account/password", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Update Account Profile 个人设置-基本设置：部分更新 profile，返回更新后的完整资料。 PUT /api/account/profile */
export async function updateAccountProfile(
  body: API.AccountProfileBody,
  options?: { [key: string]: any }
) {
  return request<API.CurrentUserResponse>("/api/account/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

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

/** Reset Password 忘记密码：用户名+注册邮箱匹配后重置并吊销全部会话。

用户名不存在与邮箱不匹配同码同文案（防枚举）。 POST /api/password/reset */
export async function resetPassword(
  body: API.PasswordResetParams,
  options?: { [key: string]: any }
) {
  return request<API.EmptyResponse>("/api/password/reset", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Register 注册新用户；成功不自动登录（前端跳登录页），data 恒为 null。 POST /api/register */
export async function register(
  body: API.RegisterParams,
  options?: { [key: string]: any }
) {
  return request<API.EmptyResponse>("/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
