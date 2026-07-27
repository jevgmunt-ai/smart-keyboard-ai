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
          title: t.emptyTextTitle,
          description: t.emptyTextDesc,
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
            title: action === "grammar" ? t.toastGrammar :
                   action === "translate" ? t.toastTranslate :
                   t.toastTone,
            description: t.toastSuccess,
          });
        }
      } catch (err: any) {
        console.error("AI error:", err);
        const message = err?.message || "Error";

        if (message.includes("429")) {
          toast({ title: t.errRate, description: t.errRateDesc, variant: "destructive" });
        } else if (message.includes("402")) {
          toast({ title: t.errCredits, description: t.errCreditsDesc, variant: "destructive" });
        } else {
          toast({ title: t.errGeneric, description: message, variant: "destructive" });
        }
      } finally {
        setIsLoading(false);
        setLoadingAction(null);
      }
    },
    [text, selectedLanguage, selectedTone, toast, t]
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
