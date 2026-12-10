import { API_BASE_URL } from "$app/env/private";

type AuthApiResponse = {
  access_token?: unknown;
  refresh_token?: unknown;
  expires_in?: unknown;
  message?: unknown;
}

export class AuthApiError extends Error {
  // i just know that Error has no status attribute rn
  public status: number;

  constructor(message: string, status: number){
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

function getApiMessage(body: unknown): string | undefined {
	if (typeof body === 'object' && body !== null && 'message' in body) {
		const message = body.message;
		return typeof message === 'string' ? message : undefined;
	}

	return undefined;
}

export async function authApiRequest(path: string, payload: Record<string, string>): Promise<AuthApiResponse> {
  const res = await fetch(`${API_BASE_URL}/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const body: unknown = await res.json().catch(() => null);
  const message = getApiMessage(body);

  if(!res.ok){
    throw new AuthApiError(message ?? "Authentication request failed", res.status)
  }

  return body as AuthApiResponse;
}
