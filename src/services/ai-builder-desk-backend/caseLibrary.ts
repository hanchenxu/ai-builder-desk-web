// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** List Case Libraries 分页列表：系统 admin 看全部，普通用户仅看自己为成员的库。 GET /api/case-libraries */
export async function listCaseLibraries(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listCaseLibrariesParams,
  options?: { [key: string]: any }
) {
  return request<API.CaseLibraryListResponse>("/api/case-libraries", {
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

/** Create Case Library 新增用例库：任何登录用户可建，创建人自动成为库 admin。 POST /api/case-libraries */
export async function createCaseLibrary(
  body: API.CaseLibraryBody,
  options?: { [key: string]: any }
) {
  return request<API.CaseLibraryItemResponse>("/api/case-libraries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get Case Library 查单个库：需在可见范围内。 GET /api/case-libraries/${param0} */
export async function getCaseLibrary(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getCaseLibraryParams,
  options?: { [key: string]: any }
) {
  const { library_id: param0, ...queryParams } = params;
  return request<API.CaseLibraryItemResponse>(`/api/case-libraries/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Update Case Library 部分更新：需库写权限；code 冲突返回 40910。 PUT /api/case-libraries/${param0} */
export async function updateCaseLibrary(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateCaseLibraryParams,
  body: API.CaseLibraryUpdateBody,
  options?: { [key: string]: any }
) {
  const { library_id: param0, ...queryParams } = params;
  return request<API.CaseLibraryItemResponse>(`/api/case-libraries/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete Case Library 逻辑删除：需库写权限 + 库内无未删除的目录/用例（严格校验）。 DELETE /api/case-libraries/${param0} */
export async function deleteCaseLibrary(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteCaseLibraryParams,
  options?: { [key: string]: any }
) {
  const { library_id: param0, ...queryParams } = params;
  return request<API.EmptyResponse>(`/api/case-libraries/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** List Library Members 成员列表：需在可见范围内（viewer 也可查看成员配置）。 GET /api/case-libraries/${param0}/members */
export async function listCaseLibraryMembers(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listCaseLibraryMembersParams,
  options?: { [key: string]: any }
) {
  const { library_id: param0, ...queryParams } = params;
  return request<API.CaseLibraryMembersResponse>(
    `/api/case-libraries/${param0}/members`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Replace Library Members 全量覆盖成员：需库写权限；用户名须存在，且至少保留一名 admin。 PUT /api/case-libraries/${param0}/members */
export async function replaceCaseLibraryMembers(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.replaceCaseLibraryMembersParams,
  body: API.CaseLibraryMembersBody,
  options?: { [key: string]: any }
) {
  const { library_id: param0, ...queryParams } = params;
  return request<API.CaseLibraryMembersResponse>(
    `/api/case-libraries/${param0}/members`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}
