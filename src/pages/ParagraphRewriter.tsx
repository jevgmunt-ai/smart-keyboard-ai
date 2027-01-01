import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { Loader2, Sparkles, Copy, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

const MAX_LEN = 5000;

const ParagraphRewriter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const rewrite = async () => {
    if (!input.trim()) {
      toast({ title: "Prázdný text", description: "Vložte odstavec k přepsání.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setOutput("");
    try {
      const { data, error } = await supabase.functions.invoke("ai-keyboard", {
        body: { action: "rewrite", text: input.trim() },
      });
      if (error) throw new Error(error.message || "Request failed");
      if (data?.result) {
        setOutput(data.result);
        toast({ title: "✨ Odstavec přepsán", description: "Text byl úspěšně přepsán." });
      }
    } catch (err: any) {
      const msg = err?.message || "Neznámá chyba";
      toast({ title: "Chyba", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    toast({ title: "Zkopírováno", description: "Přepsaný text je ve schránce." });
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Zpět na klávesnici
        </Link>

        <header className="flex items-center gap-3 mb-6">
          <img src={logo} alt="SmartType AI logo" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold">Paragraph Rewriter — přepisovač odstavců zdarma</h1>
            <p className="text-sm text-muted-foreground">Free online AI paragraph rewriter for students & professionals</p>
          </div>
        </header>

        <section className="space-y-4">
          <div>
            <label htmlFor="input" className="block text-sm font-medium mb-2">Původní odstavec</label>
            <Textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))}
              placeholder="Vložte odstavec, který chcete přepsat…"
              className="min-h-[180px]"
              aria-label="Původní odstavec k přepsání"
            />
            <p className="text-xs text-muted-foreground mt-1">{input.length} / {MAX_LEN} znaků</p>
          </div>

          <Button onClick={rewrite} disabled={loading} className="w-full sm:w-auto" size="lg">
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            Přepsat odstavec
          </Button>

          {output && (
            <div>
              <label htmlFor="output" className="block text-sm font-medium mb-2">Přepsaný odstavec</label>
              <Textarea id="output" value={output} readOnly className="min-h-[180px]" aria-label="Přepsaný odstavec" />
              <Button variant="outline" size="sm" onClick={copy} className="mt-2">
                <Copy className="w-4 h-4 mr-2" /> Kopírovat
              </Button>
            </div>
          )}
        </section>

        <article className="prose prose-sm mt-12 text-muted-foreground max-w-none">
          <h2 className="text-xl font-semibold text-foreground">O nástroji Paragraph Rewriter</h2>
          <p>
            Náš AI paragraph rewriter vám pomůže přepsat jakýkoliv odstavec — vylepší srozumitelnost, styl a plynulost textu
            při zachování původního významu. Ideální pro studenty, kteří chtějí eliminovat plagiát v esejích, i pro profesionály,
            kteří potřebují rychle vytvořit alternativní formulaci obchodních e-mailů, blogových článků nebo popisů produktů.
          </p>
          <h2 className="text-xl font-semibold text-foreground">Jak přepisovač odstavců funguje</h2>
          <ol>
            <li>Vložte odstavec do horního pole.</li>
            <li>Klikněte na <em>Přepsat odstavec</em>.</li>
            <li>AI vygeneruje přepsanou verzi, kterou můžete zkopírovat jedním klikem.</li>
          </ol>
          <h2 className="text-xl font-semibold text-foreground">Proč používat AI rewriter</h2>
          <ul>
            <li>Zdarma a bez limitů registrace</li>
            <li>Zachovává původní jazyk (čeština, angličtina, 50+ jazyků)</li>
            <li>Vylepšuje gramatiku i styl současně</li>
            <li>Vhodné pro akademické, marketingové i běžné texty</li>
          </ul>
        </article>
      </div>
    </main>
  );
};

export default ParagraphRewriter;
