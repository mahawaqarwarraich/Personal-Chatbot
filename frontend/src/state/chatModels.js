import { CONVERSATION_TITLE_LENGTH } from "../config/constants";
import { createId } from "../utils/id";

export const ROLES = {
  USER: "user",
  ASSISTANT: "assistant",
};

export const MESSAGE_STATUS = {
  OK: "ok",
  ERROR: "error",
};

export function createMessage(role, content, { status = MESSAGE_STATUS.OK, truncated = false } = {}) {
  return {
    id: createId(),
    role,
    content,
    status,
    truncated,
    createdAt: Date.now(),
  };
}

export function createConversation(firstMessage) {
  return {
    id: createId(),
    title: toTitle(firstMessage),
    messages: [],
    createdAt: Date.now(),
  };
}

function toTitle(text) {
  const singleLine = text.replace(/\s+/g, " ").trim();
  return singleLine.length > CONVERSATION_TITLE_LENGTH
    ? `${singleLine.slice(0, CONVERSATION_TITLE_LENGTH).trimEnd()}…`
    : singleLine;
}
