import { ChatInput } from "./ChatInput";
import { EmptyState } from "./EmptyState";
import { MessageList } from "./MessageList";

export function ChatWindow({ conversation, isSending, onSend }) {
  const hasMessages = conversation?.messages.length > 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {hasMessages ? (
        <MessageList messages={conversation.messages} isSending={isSending} />
      ) : (
        <EmptyState onSelectPrompt={onSend} />
      )}

      {/* key resets the draft when switching conversations */}
      <ChatInput key={conversation?.id ?? "new"} onSend={onSend} isSending={isSending} />
    </div>
  );
}
