// Shared helper: calls the ai-keyboard edge function. The MCP entry uses OAuth,
// so tool handlers forward the caller's verified access token so RLS/JWT
// checks in the edge function run as that user.

type Payload = {
  action: "grammar" | "translate" | "tone" | "rewrite";
  text: string;
  language?: string;
  tone?: "formal" | "friendly" | "professional";
};

export async function callAiKeyboard(payload: Payload, userToken: string): Promise<string> {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const anonKey = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
  if (!supabaseUrl || !anonKey) {
    throw new Error("Backend not configured");
  }
  if (!userToken) {
    throw new Error("Missing user token");
  }

  const res = await fetch(`${supabaseUrl}/functions/v1/ai-keyboard`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: anonKey,
      Authorization: `Bearer ${userToken}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`AI backend error (${res.status}): ${errText || res.statusText}`);
  }

  const data = (await res.json()) as { result?: string; error?: string };
  if (data.error) throw new Error(data.error);
  if (!data.result) throw new Error("Empty result from AI backend");
  return data.result;
}
