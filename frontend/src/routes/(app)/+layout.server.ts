import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";
import { apiRequest } from "#lib/server/api.ts";
import { meProfileResponseSchema } from "#lib/schemas.ts";

export const load: LayoutServerLoad = async({ parent, locals }) => {
  const { isAuthenticated } = await parent();
  const accessToken = locals.accessToken;

  if (!isAuthenticated) redirect(303, "/auth/login");

  const user = await apiRequest("/api/users/me", {
    responseSchema: meProfileResponseSchema,
    accessToken: accessToken,
  });

  return {
    user,
  };
}
