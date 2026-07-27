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

  return (
    <div className="w-full bg-keyboard-bg px-1 pt-2 pb-1 safe-area-bottom">
      {rows.map((row, ri) => (
        <div key={ri} className="flex justify-center gap-[3px] mb-[3px]">
          {row.map((key) => {
            const isSpecial = key === "⇧" || key === "⌫";
            const isShiftActive = key === "⇧" && shifted;
            const isPressed = pressedKey === key;

            return (
              <button
                key={key}
                onPointerDown={() => handleKey(key)}
                aria-label={key === "⇧" ? "Shift" : key === "⌫" ? "Backspace" : key}
                className={`
                  font-mono-key flex items-center justify-center rounded-md
                  text-sm font-medium select-none transition-all duration-75
                  ${isSpecial ? "min-w-[42px] px-2" : "min-w-[30px] flex-1 max-w-[38px]"}
                  h-[42px]
                  ${isShiftActive
                    ? "bg-primary text-primary-foreground shadow-[0_2px_0_hsl(var(--key-shadow))]"
                    : "bg-keyboard-key text-foreground shadow-[0_2px_0_hsl(var(--key-shadow))]"
                  }
                  ${isPressed ? "animate-key-press" : ""}
                  active:scale-95 active:shadow-none
                `}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}

      {/* Space bar row */}
      <div className="flex justify-center gap-[3px] mt-[2px]">
        <button
          onPointerDown={() => onKeyPress("123")}
          aria-label="Číslice a symboly"
          className="min-w-[42px] h-[42px] rounded-md bg-secondary text-secondary-foreground text-xs font-medium"
        >
          123
        </button>
        <button
          onPointerDown={() => onKeyPress(" ")}
          aria-label={t.spaceKey}
          className="flex-1 h-[42px] rounded-md bg-keyboard-key text-muted-foreground text-sm font-medium shadow-[0_2px_0_hsl(var(--key-shadow))] active:scale-[0.99] active:shadow-none"
        >
          {t.spaceKey}
        </button>
        <button
          onPointerDown={() => onKeyPress("\n")}
          aria-label="Enter"
          className="min-w-[70px] h-[42px] rounded-md bg-primary text-primary-foreground text-sm font-semibold"
        >
          ↵
        </button>
      </div>
    </div>
  );
}
