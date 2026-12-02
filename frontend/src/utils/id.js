// UUIDs match the backend's conversationId validation.
export function createId() {
  return crypto.randomUUID();
}
