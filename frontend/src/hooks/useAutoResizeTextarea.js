import { useLayoutEffect } from "react";

// Grows the textarea with its content. Cap the height with a max-h-* class on the element.
export function useAutoResizeTextarea(textareaRef, value) {
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [textareaRef, value]);
}
