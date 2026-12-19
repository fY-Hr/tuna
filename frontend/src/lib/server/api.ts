import { API_BASE_URL } from "$app/env/private";
import { z } from "zod";

interface ApiRequestOptions<T extends z.ZodType> {
   method?: "GET" | "POST" | "PATCH" | "DELETE",
   body?: Record<string, unknown>,
   responseSchema: T,
   accessToken?: string,
}

export class ApiError extends Error {

  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const errorResponseSchema = z.object({ message: z.string() });

export async function apiRequest<T extends z.ZodType>(
  path: string,
  {
    method = "GET",
    body,
    responseSchema,
    accessToken
  }: ApiRequestOptions<T>
): Promise<z.infer<T>> {
  const headers = new Headers();
  const baseUrl = API_BASE_URL.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (body != undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`)
  }

  const res = await fetch(`${baseUrl}${normalizedPath}`, {
    method: method,
    headers: headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(5000), // timeout after 5 sec
  });

  const responseBody: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const errorParse = errorResponseSchema.safeParse(responseBody);
    throw new ApiError(errorParse.success ? errorParse.data.message : "API request failed", res.status);
  }

  const parsed = responseSchema.safeParse(responseBody);

  if (!parsed.success) {
    throw new ApiError("Invalid API response", 502);
  }

  return parsed.data;
}
