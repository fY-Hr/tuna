import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals }) => {
  const isAuthenticated:boolean = Boolean(locals.accessToken);
  return { isAuthenticated };
};
