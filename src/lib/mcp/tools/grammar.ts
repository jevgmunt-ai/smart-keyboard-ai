import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { callAiKeyboard } from "./_gateway";

export default defineTool({
  name: "fix_grammar",
  title: "Opravit gramatiku",
  description:
    "Opraví gramatické, pravopisné a interpunkční chyby v zadaném textu. Zachovává původní jazyk a význam. Vrací pouze opravený text.",
  inputSchema: {
    text: z.string().min(1).describe("Text, ve kterém se mají opravit gramatické chyby (max 5000 znaků)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async ({ text }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const result = await callAiKeyboard({ action: "grammar", text }, ctx.getToken() ?? "");
    return { content: [{ type: "text", text: result }], structuredContent: { result } };
  },
});
