import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { AIAction, ToneStyle } from "@/components/AIToolbar";
import { useToast } from "@/hooks/use-toast";
import { useI18n } from "@/lib/i18n";

export function useAIKeyboard() {
  const [text, setText] = useState("");
  const [correctedText, setCorrectedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState<AIAction | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [selectedTone, setSelectedTone] = useState<ToneStyle>("formal");
  const { toast } = useToast();
  const t = useI18n();

  const handleKeyPress = useCallback((key: string) => {
    if (key === "Backspace") {
      setText((prev) => prev.slice(0, -1));
    } else if (key === "123" || key === "\n") {
      // ignore for now
    } else {
      setText((prev) => prev + key);
    }
  }, []);

  const handleAIAction = useCallback(
    async (action: AIAction, options?: { language?: string; tone?: ToneStyle }) => {
      if (!text.trim()) {
        toast({
          title: "Prázdný text",
          description: "Napište nějaký text před použitím AI funkce.",
          variant: "destructive",
        });
        return;
      }

      setIsLoading(true);
      setLoadingAction(action);
      setCorrectedText(null);

      try {
        const { data, error } = await supabase.functions.invoke("ai-keyboard", {
          body: {
            action,
            text: text.trim(),
            language: options?.language || selectedLanguage,
            tone: options?.tone || selectedTone,
          },
        });

        if (error) {
          throw new Error(error.message || "AI request failed");
        }

        if (data?.result) {
          setCorrectedText(data.result);
          toast({
            title: action === "grammar" ? "✨ Gramatika opravena" :
                   action === "translate" ? "🌍 Text přeložen" :
                   "✍️ Tón upraven",
            description: "Text byl úspěšně zpracován.",
          });
        }
      } catch (err: any) {
        console.error("AI error:", err);
        const message = err?.message || "Neznámá chyba";
        
        if (message.includes("429")) {
          toast({ title: "Příliš mnoho požadavků", description: "Zkuste to znovu za chvíli.", variant: "destructive" });
        } else if (message.includes("402")) {
          toast({ title: "Nedostatek kreditů", description: "Doplňte kredity v nastavení.", variant: "destructive" });
        } else {
          toast({ title: "Chyba AI", description: message, variant: "destructive" });
        }
      } finally {
        setIsLoading(false);
        setLoadingAction(null);
      }
    },
    [text, selectedLanguage, selectedTone, toast]
  );

  return {
    text,
    setText,
    correctedText,
    isLoading,
    loadingAction,
    selectedLanguage,
    setSelectedLanguage,
    selectedTone,
    setSelectedTone,
    handleKeyPress,
    handleAIAction,
  };
}
