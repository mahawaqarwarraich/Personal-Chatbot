// The ONLY place the UI gets replies from.
import { postJson } from "./apiClient";

/**
 * @param {{ conversationId: string, message: string }} request
 * @returns {Promise<{ conversationId: string, reply: string, truncated: boolean }>}
 */
export async function sendMessage({ conversationId, message }) {
  const { reply, truncated = false } = await postJson("/api/chat", { conversationId, message });
  return { conversationId, reply, truncated };
}
