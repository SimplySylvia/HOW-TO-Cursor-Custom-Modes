import { type TypedResponse } from "@remix-run/node";

export type ApiResponse<T> = {
  requestedAt: string;
  status: number;
  data: T;
};

export function apiJson<T>(data: T, status: number = 200): TypedResponse<ApiResponse<T>> {
  return Response.json({
    requestedAt: new Date().toISOString(),
    status,
    data,
  }, { status });
}
