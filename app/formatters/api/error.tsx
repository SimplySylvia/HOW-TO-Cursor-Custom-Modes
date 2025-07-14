import type { TypedResponse } from "@remix-run/node";

export type ApiErrorResponse = {
  requestedAt: string;
  status: number;
  error: string;
};

export function apiError(message: string, status: number = 400): TypedResponse<ApiErrorResponse> {
  return Response.json({
    requestedAt: new Date().toISOString(),
    status,
    error: message,
  }, { status });
}
