import type { APIRequestContext, APIResponse } from "@playwright/test";

export async function apiRequest({
  request,
  method,
  url,
  baseUrl,
  body = null,
  headers,
}: {
  request: APIRequestContext;
  method: "POST" | "GET" | "PUT" | "DELETE";
  url: string;
  baseUrl?: string;
  body?: Record<string, unknown> | null;
  headers?: Record<string, string>;
}): Promise<{ status: number; body: unknown }> {
  let response: APIResponse;

  const options: {
    data?: Record<string, unknown> | null;
    headers?: Record<string, string>;
  } = {};

  options.headers = {
    Accept: "application/json",
    ...(headers ?? {}),
  };

  if (body !== null && body !== undefined) {
    options.data = body;
    options.headers["Content-Type"] =
      options.headers["Content-Type"] ?? "application/json";
  }

  const fullUrl = baseUrl
    ? `${baseUrl.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`
    : url;

  switch (method) {
    case "POST":
      response = await request.post(fullUrl, options);
      break;
    case "GET":
      response = await request.get(fullUrl, options);
      break;
    case "PUT":
      response = await request.put(fullUrl, options);
      break;
    case "DELETE":
      response = await request.delete(fullUrl, options);
      break;
    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }

  const status = response.status();

  let bodyData: unknown = null;
  const contentType = response.headers()["content-type"] || "";

  try {
    if (contentType.includes("application/json")) {
      bodyData = await response.json();
    } else if (contentType.includes("text/")) {
      bodyData = await response.text();
    }
  } catch (err) {
    console.warn(`Failed to parse response body for status ${status}: ${err}`);
  }

  return { status, body: bodyData };
}
