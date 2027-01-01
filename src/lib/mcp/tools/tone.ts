import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { callAiKeyboard } from "./_gateway";

export default defineTool({
  name: "change_tone",
  title: "Změnit tón textu",
  description:
    "Přepíše text v požadovaném tónu (formal, friendly, professional). Zachová jazyk a význam. Vrací pouze upravený text.",
  inputSchema: {
    text: z.string().min(1).describe("Text k úpravě tónu (max 5000 znaků)."),
    tone: z
      .enum(["formal", "friendly", "professional"])
      .describe("Cílový tón: formal, friendly nebo professional."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async ({ text, tone }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const result = await callAiKeyboard({ action: "tone", text, tone }, ctx.getToken() ?? "");
    return { content: [{ type: "text", text: result }], structuredContent: { result } };
  },
});
