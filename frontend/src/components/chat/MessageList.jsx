import { useAutoScroll } from "../../hooks/useAutoScroll";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

export function MessageList({ messages, isSending }) {
  const endRef = useAutoScroll(messages, isSending);

  return (
    <div className="scrollbar-thin flex-1 overflow-y-auto">
      <div
        role="log"
        aria-live="polite"
        className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6"
      >
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isSending && <TypingIndicator />}
        <div ref={endRef} />
      </div>
    </div>
  );
}
