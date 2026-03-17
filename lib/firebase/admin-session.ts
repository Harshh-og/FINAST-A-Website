export const ADMIN_SESSION_COOKIE = "finastra_admin_session";

export function getAdminAccessKey() {
  return process.env.ADMIN_ACCESS_KEY;
}

export function isAdminSessionValid(cookieValue: string | undefined) {
  const key = getAdminAccessKey();
  return Boolean(key && cookieValue && cookieValue === key);
}
