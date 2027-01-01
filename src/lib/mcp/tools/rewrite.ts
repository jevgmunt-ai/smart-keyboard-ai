import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { callAiKeyboard } from "./_gateway";

export default defineTool({
  name: "rewrite_paragraph",
  title: "Přepsat odstavec",
  description:
    "Přepíše zadaný odstavec pro lepší srozumitelnost, tok a volbu slov při zachování významu a jazyka. Vrací pouze přepsaný text.",
  inputSchema: {
    text: z.string().min(1).describe("Odstavec k přepsání (max 5000 znaků)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async ({ text }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const result = await callAiKeyboard({ action: "rewrite", text }, ctx.getToken() ?? "");
    return { content: [{ type: "text", text: result }], structuredContent: { result } };
  },
});
