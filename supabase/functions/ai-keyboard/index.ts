import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPTS: Record<string, string> = {
  grammar:
    "You are a grammar correction assistant. Fix all grammar, spelling, and punctuation errors in the given text. Return ONLY the corrected text, nothing else. Preserve the original language.",
  translate:
    "You are a professional translator. Translate the given text to the specified target language. Return ONLY the translated text, nothing else. Maintain the tone and meaning.",
  tone:
    "You are a writing style assistant. Rewrite the given text in the specified tone/style. Return ONLY the rewritten text, nothing else. Preserve the original language and meaning.",
  rewrite:
    "You are a paragraph rewriter. Rewrite the given paragraph to improve clarity, flow and word choice while preserving the original meaning and language. Return ONLY the rewritten paragraph, nothing else.",
};

const ALLOWED_ACTIONS = new Set(["grammar", "translate", "tone", "rewrite"]);
const ALLOWED_LANGUAGES = new Set([
  "en", "cs", "de", "fr", "es", "it", "pt", "pl", "sk", "ru", "uk",
  "nl", "sv", "no", "da", "fi", "hu", "ro", "bg", "el", "tr", "ar",
  "he", "hi", "ja", "ko", "zh", "vi", "th", "id",
]);
const ALLOWED_TONES = new Set(["formal", "friendly", "professional"]);
const MAX_TEXT_LENGTH = 5000;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // --- Require authenticated caller ---
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );
    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsErr } = await supabase.auth.getClaims(token);
    if (claimsErr || !claimsData?.claims?.sub) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // --- Input validation ---
    const { action, text, language, tone } = await req.json();

    if (!action || !text || typeof text !== "string") {
      return new Response(
        JSON.stringify({ error: "Missing action or text" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!ALLOWED_ACTIONS.has(action)) {
      return new Response(
        JSON.stringify({ error: "Invalid action" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return new Response(
        JSON.stringify({ error: `Text too long (max ${MAX_TEXT_LENGTH} characters)` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "translate" && (typeof language !== "string" || !ALLOWED_LANGUAGES.has(language))) {
      return new Response(
        JSON.stringify({ error: "Invalid or unsupported language" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "tone" && (typeof tone !== "string" || !ALLOWED_TONES.has(tone))) {
      return new Response(
        JSON.stringify({ error: "Invalid tone" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = SYSTEM_PROMPTS[action];

    let userMessage = text;
    if (action === "translate") {
      userMessage = `Translate the following text to ${language}:\n\n${text}`;
    } else if (action === "tone") {
      const toneMap: Record<string, string> = {
        formal: "formal and polished",
        friendly: "warm, casual and friendly",
        professional: "professional and business-appropriate",
      };
      userMessage = `Rewrite the following text in a ${toneMap[tone]} tone:\n\n${text}`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required, please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content?.trim();

    return new Response(
      JSON.stringify({ result }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error("ai-keyboard internal error:", e);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
