import { useEffect, useState } from "react";
import { prefersReducedMotion } from "./lib";

type Props = { words: string[]; typeSpeed?: number; deleteSpeed?: number; pause?: number; className?: string };

/** Types each word, pauses, deletes it and moves to the next, with a blinking caret. */
export function Typewriter({ words, typeSpeed = 70, deleteSpeed = 35, pause = 1500, className = "" }: Props) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const key = words.join("|");
  const word = words[index % words.length] ?? "";

  useEffect(() => {
    if (prefersReducedMotion()) return setLength(word.length);
    const full = !deleting && length === word.length;
    const timer = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (deleting && length === 0) {
          setDeleting(false);
          setIndex((i) => i + 1);
        } else setLength((n) => n + (deleting ? -1 : 1));
      },
      full ? pause : deleting ? deleteSpeed : typeSpeed,
    );
    return () => clearTimeout(timer);
  }, [key, word, length, deleting, typeSpeed, deleteSpeed, pause]);

  return (
    <span className={`lf-type ${className}`}>
      <span className="lf-sr">{words.join(", ")}</span>
      <span aria-hidden="true">{word.slice(0, length)}</span>
      <span className="lf-caret" aria-hidden="true" />
    </span>
  );
}
