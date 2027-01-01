// Only the service role may run the email queue. A token is never trusted for what
// it says about itself: anyone can write `role: service_role` into an unsigned one.
// It must be the service key itself, or pass an admin-only check on the auth server,
// which verifies the signature.
export async function isServiceRole(
  token: string,
  serviceKey: string,
  verifyAsAdmin: (token: string) => Promise<boolean>
): Promise<boolean> {
  if (!token) return false
  if (token === serviceKey) return true
  try {
    return await verifyAsAdmin(token)
  } catch {
    return false
  }
}
