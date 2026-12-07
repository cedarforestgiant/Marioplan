import { useEffect, useState } from "react";

// Types `text` out character by character, restarting whenever the text changes.
export default function TypingText({ text, speed = 28 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  const done = count >= text.length;
  return (
    <>
      {text.slice(0, count)}
      {!done && <span className="inline-block w-px h-4 align-middle bg-foreground animate-pulse ml-px" />}
    </>
  );
}