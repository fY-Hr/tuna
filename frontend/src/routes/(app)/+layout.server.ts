import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";
import { apiRequest } from "#lib/server/api.ts";
import { requestWithAuthRefresh } from "#lib/server/request-auth.ts";
import { meProfileResponseSchema } from "#lib/schemas.ts";

export const load: LayoutServerLoad = async (event) => {
  const accessToken = event.locals.accessToken;

  if (!accessToken) redirect(303, "/auth/login");

  const { data: user } = await requestWithAuthRefresh(event, async (token) => {
    return apiRequest("/api/users/me", {
      responseSchema: meProfileResponseSchema,
      accessToken: token,
    });
  });

  return { user };
}
