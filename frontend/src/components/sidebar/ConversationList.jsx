import { ConversationItem } from "./ConversationItem";

export function ConversationList({ conversations, activeConversationId, onSelect, onDelete }) {
  if (conversations.length === 0) {
    return <p className="px-5 py-2 text-sm text-neutral-500">No conversations yet.</p>;
  }

  return (
    <nav aria-label="Conversations" className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-3">
      <p className="px-2 pb-2 text-xs font-medium text-neutral-500">Recent</p>
      <ul className="space-y-0.5">
        {conversations.map((conversation) => (
          <li key={conversation.id}>
            <ConversationItem
              conversation={conversation}
              isActive={conversation.id === activeConversationId}
              onSelect={onSelect}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
