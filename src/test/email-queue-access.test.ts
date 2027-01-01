import { describe, expect, it } from "vitest";
import { isServiceRole } from "../../supabase/functions/process-email-queue/auth";

const encode = (value: object) => btoa(JSON.stringify(value));

describe("email queue access", () => {
  it("refuses an unsigned token that only claims to be the service role", async () => {
    const forged = `${encode({ alg: "none" })}.${encode({ role: "service_role" })}.`;
    const authServerRejects = async () => false;

    expect(await isServiceRole(forged, "real-service-key", authServerRejects)).toBe(false);
  });
});
