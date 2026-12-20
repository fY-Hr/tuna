import type { Cookies } from "@sveltejs/kit";
import { tokenResponseSchema, type TokenResponse } from "#lib/schemas.ts";
import { dev } from "$app/env";

export { tokenResponseSchema };

type Tokens = TokenResponse;

const base = { path: "/", httpOnly: true, sameSite: "lax", secure: !dev } as const;

export function setAuthCookies(cookies: Cookies, tokens: Tokens) {
  // to prevent the cookie last longer than the token expiration
  cookies.set("session", tokens.access_token, { ...base, maxAge: Math.max(tokens.expires_in - 30, 1) });
  cookies.set("refresh", tokens.refresh_token, { ...base, maxAge: 60 * 60 * 24 * 7 });
}

export function clearAuthCookies(cookies: Cookies) {
  cookies.delete("session", { path: "/"});
  cookies.delete("refresh", { path: "/"});
}
