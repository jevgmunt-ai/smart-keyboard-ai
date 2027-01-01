import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { callAiKeyboard } from "./_gateway";

export default defineTool({
  name: "translate_text",
  title: "Přeložit text",
  description:
    "Přeloží zadaný text do zvoleného cílového jazyka. Zachovává tón a význam. Vrací pouze přeložený text.",
  inputSchema: {
    text: z.string().min(1).describe("Text k překladu (max 5000 znaků)."),
    language: z
      .string()
      .min(2)
      .max(5)
      .describe(
        "Cílový ISO kód jazyka. Podporované: en, cs, de, fr, es, it, pt, pl, sk, ru, uk, nl, sv, no, da, fi, hu, ro, bg, el, tr, ar, he, hi, ja, ko, zh, vi, th, id.",
      ),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async ({ text, language }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const result = await callAiKeyboard({ action: "translate", text, language }, ctx.getToken() ?? "");
    return { content: [{ type: "text", text: result }], structuredContent: { result } };
  },
});
