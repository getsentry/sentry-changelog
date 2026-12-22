import { useEffect, useRef, useState } from "react";

const COPIED_FOR_MS = 2000;

/** Copies text, and reports for a moment that it did. */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // The browser refused clipboard access. Nothing was copied, so the
      // button keeps its label.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_FOR_MS);
  }

  return { copied, copy };
}
