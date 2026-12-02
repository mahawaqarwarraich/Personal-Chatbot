import { MESSAGE_STATUS, ROLES } from "../../state/chatModels";
import { AssistantAvatar } from "../ui/Avatar";
import { AlertIcon } from "../ui/icons";

export function MessageBubble({ message }) {
  if (message.role === ROLES.USER) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl bg-neutral-800 px-4 py-2.5 leading-7">
          {message.content}
        </div>
      </div>
    );
  }

  const isError = message.status === MESSAGE_STATUS.ERROR;

  return (
    <div className="flex gap-3">
      <AssistantAvatar />
      <div className="min-w-0 flex-1 pt-0.5">
        {isError ? (
          <div className="flex items-start gap-2 rounded-xl border border-red-900/60 bg-red-950/40 px-3 py-2 text-sm text-red-300">
            <AlertIcon className="mt-0.5 size-4 shrink-0" />
            <span>{message.content}</span>
          </div>
        ) : (
          <div className="whitespace-pre-wrap break-words leading-7 text-neutral-100">{message.content}</div>
        )}

        {message.truncated && (
          <p className="mt-1 text-xs text-neutral-500">This reply was cut short.</p>
        )}
      </div>
    </div>
  );
}
