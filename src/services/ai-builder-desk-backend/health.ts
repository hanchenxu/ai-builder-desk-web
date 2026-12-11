// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** Health GET /api/health */
export async function health(options?: { [key: string]: any }) {
  return request<API.HealthResponse>("/api/health", {
    method: "GET",
    ...(options || {}),
  });
}
