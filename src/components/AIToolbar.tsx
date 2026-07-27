import { Sparkles, Languages, PenLine, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSelector from "./LanguageSelector";
import { useI18n } from "@/lib/i18n";

export type AIAction = "grammar" | "translate" | "tone";
export type ToneStyle = "formal" | "friendly" | "professional";

interface AIToolbarProps {
  onAction: (action: AIAction, options?: { language?: string; tone?: ToneStyle }) => void;
  isLoading: boolean;
  loadingAction: AIAction | null;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  selectedTone: ToneStyle;
  onToneChange: (tone: ToneStyle) => void;
}

export default function AIToolbar({
  onAction,
  isLoading,
  loadingAction,
  selectedLanguage,
  onLanguageChange,
  selectedTone,
  onToneChange,
}: AIToolbarProps) {
  const t = useI18n();
  const TONES: { value: ToneStyle; label: string }[] = [
    { value: "formal", label: t.formal },
    { value: "friendly", label: t.friendly },
    { value: "professional", label: t.professional },
  ];
  return (
    <div className="w-full bg-card border-t border-border px-3 py-2 space-y-2">
      {/* AI action buttons */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5 text-xs h-8 border-primary/30 hover:bg-primary/10 hover:text-primary"
          onClick={() => onAction("grammar")}
          disabled={isLoading}
        >
          {loadingAction === "grammar" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Sparkles className="h-3.5 w-3.5" />
          )}
          {t.grammar}
        </Button>

        <Button
          size="sm"
          variant="outline"
          className="gap-1.5 text-xs h-8 border-accent/30 hover:bg-accent/10 hover:text-accent"
          onClick={() => onAction("translate", { language: selectedLanguage })}
          disabled={isLoading}
        >
          {loadingAction === "translate" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Languages className="h-3.5 w-3.5" />
          )}
          {t.translate}
        </Button>

        <LanguageSelector value={selectedLanguage} onChange={onLanguageChange} />
      </div>

      {/* Tone selector */}
      <div className="flex items-center gap-2">
        <PenLine className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground mr-1">{t.toneLabel}</span>
        {TONES.map((tone) => (
          <Button
            key={tone.value}
            size="sm"
            variant={selectedTone === tone.value ? "default" : "ghost"}
            className={`text-xs h-7 px-2.5 ${
              selectedTone === tone.value ? "" : "text-muted-foreground"
            }`}
            onClick={() => {
              onToneChange(tone.value);
              onAction("tone", { tone: tone.value });
            }}
            disabled={isLoading}
          >
            {loadingAction === "tone" && selectedTone === tone.value ? (
              <Loader2 className="h-3 w-3 animate-spin mr-1" />
            ) : null}
            {tone.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
