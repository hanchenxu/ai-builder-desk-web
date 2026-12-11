// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** List Case Directories 按库取整棵树（不分页）；viewer 可读，非成员 40310。 GET /api/case-directories */
export async function listCaseDirectories(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listCaseDirectoriesParams,
  options?: { [key: string]: any }
) {
  return request<API.CaseDirectoryTreeResponse>("/api/case-directories", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** Create Case Directory 新增目录：pid=0 为根，非 0 须为同库存在的未删除目录。 POST /api/case-directories */
export async function createCaseDirectory(
  body: API.CaseDirectoryBody,
  options?: { [key: string]: any }
) {
  return request<API.CaseDirectoryItemResponse>("/api/case-directories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get Case Directory 查单个目录：需在库可见范围内。 GET /api/case-directories/${param0} */
export async function getCaseDirectory(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getCaseDirectoryParams,
  options?: { [key: string]: any }
) {
  const { directory_id: param0, ...queryParams } = params;
  return request<API.CaseDirectoryItemResponse>(
    `/api/case-directories/${param0}`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Update Case Directory 部分更新：改 pid 须同库、非自身、非自身后代（防成环）；改 sort 即同层排序。 PUT /api/case-directories/${param0} */
export async function updateCaseDirectory(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateCaseDirectoryParams,
  body: API.CaseDirectoryUpdateBody,
  options?: { [key: string]: any }
) {
  const { directory_id: param0, ...queryParams } = params;
  return request<API.CaseDirectoryItemResponse>(
    `/api/case-directories/${param0}`,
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

/** Delete Case Directory 逻辑删除：需库写权限 + 无未删除子节点与用例（严格校验）。 DELETE /api/case-directories/${param0} */
export async function deleteCaseDirectory(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteCaseDirectoryParams,
  options?: { [key: string]: any }
) {
  const { directory_id: param0, ...queryParams } = params;
  return request<API.EmptyResponse>(`/api/case-directories/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}
