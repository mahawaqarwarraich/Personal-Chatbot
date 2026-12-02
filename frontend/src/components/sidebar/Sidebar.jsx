import { APP_NAME } from "../../config/constants";
import { IconButton } from "../ui/IconButton";
import { AssistantAvatar } from "../ui/Avatar";
import { CloseIcon, PlusIcon } from "../ui/icons";
import { ConversationList } from "./ConversationList";

// Desktop: always visible column. Mobile: slide-in drawer with a backdrop.
export function Sidebar({ conversations, activeConversationId, isOpen, onClose, onNewChat, onSelect, onDelete }) {
  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/60 transition-opacity md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-neutral-950 transition-transform duration-200 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center gap-2.5 px-4">
          <AssistantAvatar className="size-7" />
          <span className="flex-1 truncate font-semibold">{APP_NAME}</span>
          <IconButton label="Close sidebar" onClick={onClose} className="md:hidden">
            <CloseIcon />
          </IconButton>
        </div>

        <div className="px-3 pb-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex w-full items-center gap-2 rounded-lg border border-neutral-800 px-3 py-2.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800"
          >
            <PlusIcon className="size-4" />
            New chat
          </button>
        </div>

        <ConversationList
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      </aside>
    </>
  );
}
