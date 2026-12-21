import { redirect } from "@sveltejs/kit";
import { clearAuthCookies } from "#lib/server/session.ts";
import type { RequestHandler } from "./$types";

export const POST: RequestHandler = ({ cookies }) => {
  clearAuthCookies(cookies);
  redirect(303, "/auth/login");
};
