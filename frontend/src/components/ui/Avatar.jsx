import { SparkleIcon } from "./icons";

// The assistant's avatar, shown next to its messages.
export function AssistantAvatar({ className = "" }) {
  return (
    <div
      className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-cyan-500 text-neutral-950 ${className}`}
    >
      <SparkleIcon className="size-4" />
    </div>
  );
}
