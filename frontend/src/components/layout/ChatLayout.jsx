import { useState } from "react";
import { useChat } from "../../hooks/useChat";
import { ChatWindow } from "../chat/ChatWindow";
import { Sidebar } from "../sidebar/Sidebar";
import { ChatHeader } from "./ChatHeader";

// Top-level page: wires chat state into the sidebar and the chat window.
export function ChatLayout() {
  const {
    conversations,
    activeConversation,
    isSending,
    sendMessage,
    startNewChat,
    selectConversation,
    deleteConversation,
  } = useChat();

  // Only used on small screens; the sidebar is always visible on desktop.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleNewChat = () => {
    startNewChat();
    closeSidebar();
  };

  const handleSelect = (conversationId) => {
    selectConversation(conversationId);
    closeSidebar();
  };

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversation?.id ?? null}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        onNewChat={handleNewChat}
        onSelect={handleSelect}
        onDelete={deleteConversation}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          title={activeConversation?.title}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onNewChat={handleNewChat}
        />
        <ChatWindow conversation={activeConversation} isSending={isSending} onSend={sendMessage} />
      </main>
    </div>
  );
}
