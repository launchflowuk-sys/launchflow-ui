import { KeyboardEvent, useRef, useState } from "react";

type Props = { length?: number; onComplete?: (code: string) => void; disabled?: boolean; invalid?: boolean; autoFocus?: boolean };

/** One-time-code boxes: auto-advance, backspace to go back, arrow keys, and paste a whole code. */
export function OtpInput({ length = 6, onComplete, disabled = false, invalid = false, autoFocus = false }: Props) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => boxes.current[Math.max(0, Math.min(i, length - 1))]?.focus();

  const change = (i: number, raw: string) => {
    const typed = raw.replace(/\D/g, "").slice(0, length - i);
    const next = [...digits];
    if (!typed) next[i] = "";
    else [...typed].forEach((c, k) => (next[i + k] = c));
    setDigits(next);
    if (typed) focus(i + typed.length);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };
  const keyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i]) focus(i - 1);
    if (e.key === "ArrowLeft") focus(i - 1);
    if (e.key === "ArrowRight") focus(i + 1);
  };

  return (
    <div className="lf-otp" data-invalid={invalid} role="group" aria-label={`${length}-digit code`}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => void (boxes.current[i] = el)}
          value={digit}
          disabled={disabled}
          autoFocus={autoFocus && i === 0}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={length}
          aria-label={`Digit ${i + 1} of ${length}`}
          onChange={(e) => change(i, e.target.value)}
          onKeyDown={(e) => keyDown(i, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
