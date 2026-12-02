import { APP_NAME } from "../../config/constants";
import { IconButton } from "../ui/IconButton";
import { MenuIcon, PlusIcon } from "../ui/icons";

export function ChatHeader({ title, onOpenSidebar, onNewChat }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-neutral-800 px-3 md:border-none md:px-5">
      <IconButton label="Open sidebar" onClick={onOpenSidebar} className="md:hidden">
        <MenuIcon />
      </IconButton>

      <h1 className="min-w-0 flex-1 truncate text-center text-sm font-medium text-neutral-200 md:text-left md:text-base">
        {title || APP_NAME}
      </h1>

      <IconButton label="New chat" onClick={onNewChat} className="md:hidden">
        <PlusIcon />
      </IconButton>
    </header>
  );
}
