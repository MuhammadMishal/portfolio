import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Options {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
}

/**
 * Types and deletes through `words`. With reduced motion enabled it simply
 * swaps words on a timer — no per-character animation.
 */
export function useTypewriter(
  words: readonly string[],
  { typeSpeed = 65, deleteSpeed = 32, pause = 1700 }: Options = {},
): string {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!reduce || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2800);
    return () => window.clearInterval(id);
  }, [reduce, words.length]);

  useEffect(() => {
    if (reduce || words.length === 0) return;
    const word = words[index % words.length];
    const atEnd = !deleting && text === word;
    const delay = atEnd ? pause : deleting ? deleteSpeed : typeSpeed;

    const id = window.setTimeout(() => {
      if (!deleting) {
        if (atEnd) setDeleting(true);
        else setText(word.slice(0, text.length + 1));
      } else if (text.length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length - 1));
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [reduce, words, index, text, deleting, typeSpeed, deleteSpeed, pause]);

  return reduce ? (words[index % words.length] ?? "") : text;
}
