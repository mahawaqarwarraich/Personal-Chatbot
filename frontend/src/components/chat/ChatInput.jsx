import { useRef, useState } from "react";
import { DISCLAIMER, INPUT_PLACEHOLDER, MAX_MESSAGE_LENGTH } from "../../config/constants";
import { useAutoResizeTextarea } from "../../hooks/useAutoResizeTextarea";
import { ArrowUpIcon } from "../ui/icons";

const SHOW_COUNTER_FROM = MAX_MESSAGE_LENGTH * 0.8;

export function ChatInput({ onSend, isSending }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);
  useAutoResizeTextarea(textareaRef, value);

  const isTooLong = value.length > MAX_MESSAGE_LENGTH;
  const canSend = value.trim().length > 0 && !isTooLong && !isSending;

  const submit = () => {
    if (!canSend) return;
    onSend(value);
    setValue("");
  };

  const handleKeyDown = (event) => {
    // Enter sends, Shift+Enter adds a new line. Ignore Enter while an IME is composing text.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="mx-auto w-full max-w-3xl px-4 pb-3"
    >
      <div
        className={`flex items-end gap-2 rounded-3xl border bg-neutral-800 py-2 pr-2 pl-4 transition-colors ${
          isTooLong ? "border-red-500/70" : "border-neutral-700 focus-within:border-neutral-500"
        }`}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={INPUT_PLACEHOLDER}
          aria-label="Message"
          autoFocus
          className="scrollbar-thin max-h-52 flex-1 resize-none bg-transparent py-1.5 leading-6 text-neutral-100 outline-none placeholder:text-neutral-500"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-900 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-500"
        >
          <ArrowUpIcon className="size-5" />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-center gap-3 text-xs text-neutral-500">
        <span>{DISCLAIMER}</span>
        {value.length >= SHOW_COUNTER_FROM && (
          <span className={isTooLong ? "text-red-400" : undefined}>
            {value.length}/{MAX_MESSAGE_LENGTH}
          </span>
        )}
      </div>
    </form>
  );
}
