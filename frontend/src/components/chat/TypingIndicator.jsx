import { AssistantAvatar } from "../ui/Avatar";

const DOT_DELAYS_MS = [0, 150, 300];

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3" aria-label="Assistant is typing">
      <AssistantAvatar />
      <div className="flex gap-1">
        {DOT_DELAYS_MS.map((delay) => (
          <span
            key={delay}
            className="size-2 animate-bounce rounded-full bg-neutral-400"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
