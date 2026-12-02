import { ChatBubbleIcon, TrashIcon } from "../ui/icons";

export function ConversationItem({ conversation, isActive, onSelect, onDelete }) {
  return (
    <div
      className={`group flex items-center rounded-lg transition-colors ${
        isActive ? "bg-neutral-800" : "hover:bg-neutral-900"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(conversation.id)}
        aria-current={isActive ? "page" : undefined}
        className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left text-sm text-neutral-300"
      >
        <ChatBubbleIcon className="size-4 shrink-0 text-neutral-500" />
        <span className="truncate">{conversation.title}</span>
      </button>

      {/* Always visible on touch screens, hover-only on desktop */}
      <button
        type="button"
        onClick={() => onDelete(conversation.id)}
        aria-label={`Delete "${conversation.title}"`}
        title="Delete"
        className="mr-1 rounded-md p-1.5 text-neutral-500 transition hover:bg-neutral-700 hover:text-red-400 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <TrashIcon className="size-4" />
      </button>
    </div>
  );
}
