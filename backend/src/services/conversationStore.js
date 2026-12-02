// Keeps the chat history of each conversation, keyed by conversationId.
// Stored in memory: history is lost when the server restarts.
const MAX_HISTORY_MESSAGES = 1; // only the most recent message (the bot's last reply), keeps prompts cheap

const conversations = new Map();

function getHistory(conversationId) {
  return conversations.get(conversationId) || [];
}

function appendMessages(conversationId, ...messages) {
  const updated = [...getHistory(conversationId), ...messages].slice(-MAX_HISTORY_MESSAGES);
  conversations.set(conversationId, updated);
}

module.exports = {
  getHistory,
  appendMessages,
};
