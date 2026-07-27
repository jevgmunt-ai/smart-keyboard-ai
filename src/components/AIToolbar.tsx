import { Loader2 } from "lucide-react";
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
    <div className="w-full px-3 pb-2 space-y-2">
      {/* Action pills row */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          onClick={() => onAction("grammar")}
          disabled={isLoading}
          className="flex-none inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-primary text-primary-foreground shadow-[0_0_15px_hsl(var(--primary)/0.35)] hover:scale-105 active:scale-95 transition-transform disabled:opacity-60"
        >
          {loadingAction === "grammar" && <Loader2 className="h-3 w-3 animate-spin" />}
          {t.grammar}
        </button>

        <button
          onClick={() => onAction("translate", { language: selectedLanguage })}
          disabled={isLoading}
          className="flex-none inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-secondary text-secondary-foreground hover:brightness-110 active:scale-95 transition-all disabled:opacity-60"
        >
          {loadingAction === "translate" && <Loader2 className="h-3 w-3 animate-spin" />}
          {t.translate}
        </button>

        {TONES.map((tone) => {
          const active = selectedTone === tone.value;
          return (
            <button
              key={tone.value}
              onClick={() => {
                onToneChange(tone.value);
                onAction("tone", { tone: tone.value });
              }}
              disabled={isLoading}
              className={`flex-none inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-colors disabled:opacity-60 ${
                active
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-accent/25 text-foreground/80 border-accent/40 hover:bg-accent/40"
              }`}
            >
              {loadingAction === "tone" && active && <Loader2 className="h-3 w-3 animate-spin" />}
              {tone.label}
            </button>
          );
        })}
      </div>

      {/* Target language row */}
      <div className="flex items-center justify-between bg-card/80 border border-border rounded-2xl px-3 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {t.toneLabel /* reused as "Target" region label */}
        </span>
        <LanguageSelector value={selectedLanguage} onChange={onLanguageChange} />
      </div>
    </div>
  );
}
