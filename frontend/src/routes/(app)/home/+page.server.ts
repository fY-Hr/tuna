import type { PageServerLoad } from "./$types";
import { apiRequest } from "#lib/server/api.ts";
import { wavesResponseSchema } from "#lib/schemas.ts";

export const load: PageServerLoad = async () => {
  const feed = await apiRequest('/api/waves', {
    method: 'GET',
    responseSchema: wavesResponseSchema,
  })

  return {
    feed,
  };
}
