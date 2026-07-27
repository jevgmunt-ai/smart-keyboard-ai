import { useRef, useEffect } from "react";
import { useI18n } from "@/lib/i18n";


interface TextEditorProps {
  text: string;
  onChange: (text: string) => void;
  correctedText?: string | null;
  isProcessing: boolean;
}

export default function TextEditor({ text, onChange, correctedText, isProcessing }: TextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const t = useI18n();

  useEffect(() => {
    if (correctedText !== null && correctedText !== undefined) {
      onChange(correctedText);
    }
  }, [correctedText]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.max(120, ta.scrollHeight) + "px";
    }
  }, [text]);

  return (
    <div className="flex-1 flex flex-col p-3">
      <div className="flex-1 flex flex-col relative rounded-3xl border-2 border-accent/25 p-5 pt-8" style={{ backgroundColor: 'hsl(90 70% 85%)' }}>
        <div className="absolute top-3 left-4 text-[10px] font-black tracking-widest uppercase" style={{ color: 'hsl(270 60% 25%)' }}>
          Live Input
        </div>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.textareaPlaceholder}
          aria-label={t.textareaAriaLabel}
          className={`
            flex-1 w-full resize-none bg-transparent
            text-base leading-relaxed placeholder:opacity-50
            focus:outline-none selection:bg-primary/30
            font-[inherit] transition-opacity duration-200
            ${isProcessing ? "opacity-50" : "opacity-100"}
          `}
          style={{ minHeight: 120, userSelect: "text", color: 'hsl(270 60% 12%)' }}
            focus:outline-none selection:bg-primary/30
            font-[inherit] transition-opacity duration-200
            ${isProcessing ? "opacity-50" : "opacity-100"}
          `}
          style={{ minHeight: 120, userSelect: "text" }}
          readOnly={isProcessing}
        />

        {/* Character count */}
        <div className="absolute bottom-3 right-4 text-[10px] font-mono tabular-nums text-secondary">
          {text.length} chars
        </div>

        {isProcessing && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm rounded-3xl">
            <div className="flex items-center gap-2 text-sm text-primary font-semibold">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              {t.processing}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
