import { API_BASE_URL } from "$app/env/private";
import { z } from "zod";

export class AuthApiError extends Error {
  // i just know that Error has no status attribute rn
  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

const errorResponseSchema = z.object({ message: z.string() });

export async function authApiRequest<T extends z.ZodType>(
  path: string,
  payload: Record<string, string>,
  schema: T,
): Promise<z.infer<T>> {
  const res = await fetch(`${API_BASE_URL}/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5000), // timeout after 5 sec
  });

  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const errorParse = errorResponseSchema.safeParse(body);
    throw new AuthApiError(errorParse.success ? errorParse.data.message : "Authentication request failed", res.status);
  }

  const parsed = schema.safeParse(body);

  // so with zod validation, you can check the parse success or not by checking the `success` property
  if (!parsed.success) {
    throw new AuthApiError("Invalid response from API", 502);
  }

  return parsed.data;
}
