import { useEffect, useRef, useState } from "react";

interface DecryptedTextProps {
  text: string;
  speed?: number;
  className?: string;
  prefersReducedMotion?: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";

export default function DecryptedText({
  text,
  speed = 28,
  className = "",
  prefersReducedMotion = false,
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || hasAnimated.current) {
      setDisplayText(text);
      return;
    }

    hasAnimated.current = true;
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "·" || char === "/") return char;
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration += 1;
      if (iteration > text.length) {
        window.clearInterval(interval);
        setDisplayText(text);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed, prefersReducedMotion]);

  return <span className={className}>{displayText}</span>;
}
