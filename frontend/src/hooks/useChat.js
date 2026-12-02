import { useCallback, useMemo, useReducer } from "react";
import * as chatService from "../services/chatService";
import { CHAT_ACTIONS, chatReducer, initialChatState } from "../state/chatReducer";
import { MESSAGE_STATUS, ROLES, createConversation, createMessage } from "../state/chatModels";

const FALLBACK_ERROR = "Something went wrong. Please try again.";

// Connects the chat state to the chat service. Components only use what this hook returns.
export function useChat() {
  const [state, dispatch] = useReducer(chatReducer, initialChatState);
  const { conversations, activeConversationId, pendingConversationIds } = state;

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId]
  );

  const isSending = activeConversationId !== null && pendingConversationIds.includes(activeConversationId);

  const sendMessage = useCallback(
    async (text) => {
      const content = text.trim();
      if (!content) return;

      let conversationId = activeConversationId;

      // First message of a new chat creates the conversation
      if (!conversationId) {
        const conversation = createConversation(content);
        conversationId = conversation.id;
        dispatch({ type: CHAT_ACTIONS.CONVERSATION_CREATED, conversation });
      }

      dispatch({
        type: CHAT_ACTIONS.MESSAGE_ADDED,
        conversationId,
        message: createMessage(ROLES.USER, content),
      });
      dispatch({ type: CHAT_ACTIONS.REQUEST_STARTED, conversationId });

      try {
        const { reply, truncated } = await chatService.sendMessage({ conversationId, message: content });
        dispatch({
          type: CHAT_ACTIONS.MESSAGE_ADDED,
          conversationId,
          message: createMessage(ROLES.ASSISTANT, reply, { truncated }),
        });
      } catch (err) {
        dispatch({
          type: CHAT_ACTIONS.MESSAGE_ADDED,
          conversationId,
          message: createMessage(ROLES.ASSISTANT, err?.message || FALLBACK_ERROR, {
            status: MESSAGE_STATUS.ERROR,
          }),
        });
      } finally {
        dispatch({ type: CHAT_ACTIONS.REQUEST_FINISHED, conversationId });
      }
    },
    [activeConversationId]
  );

  const startNewChat = useCallback(() => dispatch({ type: CHAT_ACTIONS.NEW_CHAT_STARTED }), []);

  const selectConversation = useCallback(
    (conversationId) => dispatch({ type: CHAT_ACTIONS.CONVERSATION_SELECTED, conversationId }),
    []
  );

  const deleteConversation = useCallback(
    (conversationId) => dispatch({ type: CHAT_ACTIONS.CONVERSATION_DELETED, conversationId }),
    []
  );

  return {
    conversations,
    activeConversation,
    isSending,
    sendMessage,
    startNewChat,
    selectConversation,
    deleteConversation,
  };
}
