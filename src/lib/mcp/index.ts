import { defineMcp } from "@lovable.dev/mcp-js";
import grammarTool from "./tools/grammar";
import translateTool from "./tools/translate";
import toneTool from "./tools/tone";
import rewriteTool from "./tools/rewrite";

export default defineMcp({
  name: "smarttype-ai-keyboard",
  title: "SmartType AI Keyboard",
  version: "0.1.0",
  instructions:
    "Nástroje pro SmartType AI klávesnici. Použij `fix_grammar` pro opravu gramatiky, `translate_text` pro překlad mezi 30+ jazyky, `change_tone` pro změnu tónu (formal/friendly/professional) a `rewrite_paragraph` pro přepis odstavce. Všechny nástroje pracují s textem do 5000 znaků.",
  tools: [grammarTool, translateTool, toneTool, rewriteTool],
});
