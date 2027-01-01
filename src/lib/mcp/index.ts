import { auth, defineMcp } from "@lovable.dev/mcp-js";
import grammarTool from "./tools/grammar";
import translateTool from "./tools/translate";
import toneTool from "./tools/tone";
import rewriteTool from "./tools/rewrite";

type McpTools = Parameters<typeof defineMcp>[0]["tools"];

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "smarttype-ai-keyboard",
  title: "SmartType AI Keyboard",
  version: "0.2.0",
  instructions:
    "Nástroje pro SmartType AI klávesnici. Použij `fix_grammar` pro opravu gramatiky, `translate_text` pro překlad mezi 30+ jazyky, `change_tone` pro změnu tónu (formal/friendly/professional) a `rewrite_paragraph` pro přepis odstavce. Volající musí být přihlášený uživatel SmartType.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  // defineTool types an absent outputSchema as `undefined`, which the library's own
  // AnyToolDefinition rejects under exactOptionalPropertyTypes; the values are valid tools.
  tools: [grammarTool, translateTool, toneTool, rewriteTool] as unknown as McpTools,
});
