// Pure state transitions for the chat. No side effects, no API calls.
export const CHAT_ACTIONS = {
  CONVERSATION_CREATED: "CONVERSATION_CREATED",
  CONVERSATION_SELECTED: "CONVERSATION_SELECTED",
  CONVERSATION_DELETED: "CONVERSATION_DELETED",
  NEW_CHAT_STARTED: "NEW_CHAT_STARTED",
  MESSAGE_ADDED: "MESSAGE_ADDED",
  REQUEST_STARTED: "REQUEST_STARTED",
  REQUEST_FINISHED: "REQUEST_FINISHED",
};

export const initialChatState = {
  conversations: [], // newest first
  activeConversationId: null, // null = "new chat" screen
  pendingConversationIds: [], // conversations waiting for a reply
};

export function chatReducer(state, action) {
  switch (action.type) {
    case CHAT_ACTIONS.CONVERSATION_CREATED:
      return {
        ...state,
        conversations: [action.conversation, ...state.conversations],
        activeConversationId: action.conversation.id,
      };

    case CHAT_ACTIONS.CONVERSATION_SELECTED:
      return { ...state, activeConversationId: action.conversationId };

    case CHAT_ACTIONS.CONVERSATION_DELETED:
      return {
        ...state,
        conversations: state.conversations.filter((c) => c.id !== action.conversationId),
        activeConversationId:
          state.activeConversationId === action.conversationId ? null : state.activeConversationId,
        pendingConversationIds: state.pendingConversationIds.filter(
          (id) => id !== action.conversationId
        ),
      };

    case CHAT_ACTIONS.NEW_CHAT_STARTED:
      return { ...state, activeConversationId: null };

    case CHAT_ACTIONS.MESSAGE_ADDED:
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, messages: [...c.messages, action.message] } : c
        ),
      };

    case CHAT_ACTIONS.REQUEST_STARTED:
      return {
        ...state,
        pendingConversationIds: [...state.pendingConversationIds, action.conversationId],
      };

    case CHAT_ACTIONS.REQUEST_FINISHED:
      return {
        ...state,
        pendingConversationIds: state.pendingConversationIds.filter(
          (id) => id !== action.conversationId
        ),
      };

    default:
      return state;
  }
}
