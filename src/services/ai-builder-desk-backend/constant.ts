// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** List Constants 管理页分页列表：固定过滤已删除，含停用（active 参数可筛）。 GET /api/constants */
export async function listConstants(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listConstantsParams,
  options?: { [key: string]: any }
) {
  return request<API.ConstantListResponse>("/api/constants", {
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

/** Create Constant 新增常量：任何登录用户可建，creator 记当前用户。 POST /api/constants */
export async function createConstant(
  body: API.ConstantBody,
  options?: { [key: string]: any }
) {
  return request<API.ConstantItemResponse>("/api/constants", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Update Constant 部分更新：仅创建人/系统管理员；改 pid 时防环、父须有效。 PUT /api/constants/${param0} */
export async function updateConstant(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateConstantParams,
  body: API.ConstantUpdateBody,
  options?: { [key: string]: any }
) {
  const { constant_id: param0, ...queryParams } = params;
  return request<API.ConstantItemResponse>(`/api/constants/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete Constant 逻辑删除，三重校验：存在 → 已停用 → 无未删除子节点。 DELETE /api/constants/${param0} */
export async function deleteConstant(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteConstantParams,
  options?: { [key: string]: any }
) {
  const { constant_id: param0, ...queryParams } = params;
  return request<API.EmptyResponse>(`/api/constants/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Convert Constants key→value 批量转换：已删除的查无此 key，停用的照常转换。 POST /api/constants/convert */
export async function convertConstants(
  body: API.ConvertParams,
  options?: { [key: string]: any }
) {
  return request<API.ConvertResponse>("/api/constants/convert", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Constant Tree 树查询：业务「新增/编辑」选择器传 active_only=true 只取启用项。 GET /api/constants/tree */
export async function listConstantTree(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listConstantTreeParams,
  options?: { [key: string]: any }
) {
  return request<API.ConstantTreeResponse>("/api/constants/tree", {
    method: "GET",
    params: {
      // business_source has a default value: 0
      business_source: "0",
      ...params,
    },
    ...(options || {}),
  });
}
