import { authenticate } from "#lib/server/auth.ts";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals }) => {
  const isAuthenticated:boolean = await authenticate(locals.accessToken);
  return { isAuthenticated };
};
