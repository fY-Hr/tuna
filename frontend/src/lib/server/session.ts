import { z } from "zod";
import type { Cookies } from "@sveltejs/kit";
import { dev } from "$app/env";

export const tokenResponseSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  expires_in: z.number().int().positive(),
});

type Tokens = z.infer<typeof tokenResponseSchema>;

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
