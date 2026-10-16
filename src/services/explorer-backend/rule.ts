// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** List Rules GET /api/rule */
export async function listRule(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listRuleParams,
  options?: { [key: string]: any }
) {
  return request<API.RuleListResponse>("/api/rule", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // pageSize has a default value: 10
      pageSize: "10",

      ...params,
    },
    ...(options || {}),
  });
}

/** Create Rule POST /api/rule */
export async function createRule(
  body: API.RuleBody,
  options?: { [key: string]: any }
) {
  return request<API.RuleItemResponse>("/api/rule", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Update Rule PUT /api/rule/${param0} */
export async function updateRule(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateRuleParams,
  body: API.RuleBody,
  options?: { [key: string]: any }
) {
  const { key: param0, ...queryParams } = params;
  return request<API.RuleItemResponse>(`/api/rule/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Remove Rule DELETE /api/rule/${param0} */
export async function removeRule(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.removeRuleParams,
  options?: { [key: string]: any }
) {
  const { key: param0, ...queryParams } = params;
  return request<API.EmptyResponse>(`/api/rule/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}
