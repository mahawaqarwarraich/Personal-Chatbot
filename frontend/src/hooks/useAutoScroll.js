import { useEffect, useRef } from "react";

// Scrolls the returned ref's element into view whenever messages or the typing state change.
export function useAutoScroll(messages, isSending) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending]);

  return endRef;
}
