import { useState } from "react";
import { useI18n } from "@/lib/i18n";

const ROWS_LOWER = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
];

const ROWS_UPPER = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["⇧", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

interface KeyboardLayoutProps {
  onKeyPress: (key: string) => void;
}

export default function KeyboardLayout({ onKeyPress }: KeyboardLayoutProps) {
  const t = useI18n();
  const [shifted, setShifted] = useState(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const rows = shifted ? ROWS_UPPER : ROWS_LOWER;

  const handleKey = (key: string) => {
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 100);

    if (key === "⇧") {
      setShifted((s) => !s);
      return;
    }
    if (key === "⌫") {
      onKeyPress("Backspace");
      return;
    }
    onKeyPress(key);
    if (shifted) setShifted(false);
  };

  const keyBase =
    "font-mono-key flex items-center justify-center rounded-lg text-sm font-semibold text-foreground select-none border-b-2 border-black/40 active:scale-95 active:border-b-0 transition-all duration-75";
  const letterBg = "bg-accent/30";
  const specialBg = "bg-muted";

  return (
    <div className="w-full bg-keyboard-bg px-2 pt-2 pb-2 safe-area-bottom">
      {rows.map((row, ri) => {
        const isMidRow = ri === 1;
        return (
          <div
            key={ri}
            className={`flex justify-center gap-1 mb-1.5 ${isMidRow ? "px-4" : ""}`}
          >
            {row.map((key) => {
              const isSpecial = key === "⇧" || key === "⌫";
              const isShiftActive = key === "⇧" && shifted;

              return (
                <button
                  key={key}
                  onPointerDown={() => handleKey(key)}
                  aria-label={key === "⇧" ? "Shift" : key === "⌫" ? "Backspace" : key}
                  className={`
                    ${keyBase} h-11
                    ${isSpecial ? "w-11 shrink-0" : "flex-1 min-w-0"}
                    ${isShiftActive ? "bg-primary text-primary-foreground" : isSpecial ? specialBg : letterBg}
                    ${pressedKey === key ? "brightness-125" : ""}
                  `}
                >
                  {key}
                </button>
              );
            })}
          </div>
        );
      })}

      {/* Bottom row: 123 · space · return */}
      <div className="flex justify-center gap-1">
        <button
          onPointerDown={() => onKeyPress("123")}
          aria-label="123"
          className={`${keyBase} h-11 basis-[15%] ${specialBg} text-xs`}
        >
          123
        </button>
        <button
          onPointerDown={() => onKeyPress(" ")}
          aria-label={t.spaceKey}
          className={`${keyBase} h-11 flex-1 ${letterBg} text-muted-foreground text-xs`}
        >
          {t.spaceKey}
        </button>
        <button
          onPointerDown={() => onKeyPress("\n")}
          aria-label="Enter"
          className={`${keyBase} h-11 basis-[22%] bg-secondary text-secondary-foreground text-[11px] font-black uppercase tracking-wider border-b-2 border-black/60`}
        >
          Return
        </button>
      </div>
    </div>
  );
}
