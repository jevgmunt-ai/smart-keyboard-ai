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

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.max(120, ta.scrollHeight) + "px";
    }
  }, [text]);

  return (
    <div className="flex-1 flex flex-col relative">
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Začněte psát nebo použijte klávesnici níže..."
        aria-label="Textové pole pro psaní a úpravy pomocí AI"
        className={`
          flex-1 w-full resize-none bg-transparent px-4 py-3
          text-base leading-relaxed placeholder:text-muted-foreground/50
          focus:outline-none selection:bg-primary/20
          font-[inherit] transition-opacity duration-200
          ${isProcessing ? "opacity-50" : "opacity-100"}
        `}
        style={{ minHeight: 120, userSelect: "text" }}
        readOnly={isProcessing}
      />

      {/* Character count */}
      <div className="absolute bottom-2 right-3 text-[10px] text-muted-foreground/40 tabular-nums">
        {text.length}
      </div>

      {/* Processing indicator overlay */}
      {isProcessing && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm rounded-lg">
          <div className="flex items-center gap-2 text-sm text-primary">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            AI zpracovává...
          </div>
        </div>
      )}
    </div>
  );
}
