import { SUGGESTED_PROMPTS, WELCOME_TITLE } from "../../config/constants";
import { AssistantAvatar } from "../ui/Avatar";

export function EmptyState({ onSelectPrompt }) {
  return (
    <div className="scrollbar-thin flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-8">
      <AssistantAvatar className="mb-5 size-12" />
      <h2 className="mb-8 max-w-xl text-center text-2xl font-semibold text-neutral-100 md:text-3xl">
        {WELCOME_TITLE}
      </h2>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {SUGGESTED_PROMPTS.map(({ title, prompt }) => (
          <button
            key={title}
            type="button"
            onClick={() => onSelectPrompt(prompt)}
            className="rounded-2xl border border-neutral-800 px-4 py-3 text-left transition-colors hover:bg-neutral-800"
          >
            <span className="block text-sm font-medium text-neutral-200">{title}</span>
            <span className="block truncate text-sm text-neutral-500">{prompt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
