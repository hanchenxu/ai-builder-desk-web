// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** List Test Cases 分页筛选：系统 admin 看全部，普通用户仅看自己为成员的库。 GET /api/test-cases */
export async function listTestCases(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listTestCasesParams,
  options?: { [key: string]: any }
) {
  return request<API.TestCaseListResponse>("/api/test-cases", {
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

/** Create Test Case 新增用例：需库写权限；目录须同库；case_code 留空自动生成。 POST /api/test-cases */
export async function createTestCase(
  body: API.TestCaseBody,
  options?: { [key: string]: any }
) {
  return request<API.TestCaseItemResponse>("/api/test-cases", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get Test Case 查单个用例：需在库可见范围内。 GET /api/test-cases/${param0} */
export async function getTestCase(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getTestCaseParams,
  options?: { [key: string]: any }
) {
  const { case_id: param0, ...queryParams } = params;
  return request<API.TestCaseItemResponse>(`/api/test-cases/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Update Test Case 部分更新：改目录须同库；case_code 冲突返回 40912。 PUT /api/test-cases/${param0} */
export async function updateTestCase(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.updateTestCaseParams,
  body: API.TestCaseUpdateBody,
  options?: { [key: string]: any }
) {
  const { case_id: param0, ...queryParams } = params;
  return request<API.TestCaseItemResponse>(`/api/test-cases/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete Test Case 逻辑删除：需库写权限。 DELETE /api/test-cases/${param0} */
export async function deleteTestCase(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteTestCaseParams,
  options?: { [key: string]: any }
) {
  const { case_id: param0, ...queryParams } = params;
  return request<API.EmptyResponse>(`/api/test-cases/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}
