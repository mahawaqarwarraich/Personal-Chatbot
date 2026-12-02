const { generateReply } = require("../services/llmService");
const { LLMError, LLM_ERROR_CODES } = require("../services/llmError");
const { getHistory, appendMessages } = require("../services/conversationStore");
const { sendMessageSchema } = require("../validators/chatValidator");
const { SYSTEM_PROMPT } = require("../prompts");

// Maps LLM error codes to what the client sees. Internal details are never exposed.
const ERROR_RESPONSES = {
  [LLM_ERROR_CODES.TIMEOUT]: [504, "The model took too long to respond. Please try again."],
  [LLM_ERROR_CODES.UNAVAILABLE]: [503, "The chatbot is temporarily unavailable. Please try again later."],
  [LLM_ERROR_CODES.RATE_LIMITED]: [429, "Too many requests. Please wait a moment and try again."],
  [LLM_ERROR_CODES.MISCONFIGURED]: [500, "The chatbot is not configured correctly."],
  [LLM_ERROR_CODES.EMPTY_RESPONSE]: [502, "The model returned an empty response. Please try again."],
  [LLM_ERROR_CODES.PROVIDER_ERROR]: [502, "The model service returned an error. Please try again."],
};

async function sendMessage(req, res) {
  // 1. Validate input
  const parsed = sendMessageSchema.safeParse(req.body || {});

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const { conversationId, message } = parsed.data;
  const userMessage = { role: "user", content: message };

  try {
    // 2. Send the prompt with this conversation's previous messages to the LLM
    const { text, truncated } = await generateReply([...getHistory(conversationId), userMessage], {
      systemPrompt: SYSTEM_PROMPT,
    });

    // 3. Save the exchange only after a successful reply, so failed attempts don't pollute history
    appendMessages(conversationId, userMessage, { role: "assistant", content: text });

    // 4. Return it
    return res.status(200).json({ conversationId, reply: text, truncated });
  } catch (err) {
    console.error("Chat request failed:", err);

    const [status, error] =
      (err instanceof LLMError && ERROR_RESPONSES[err.code]) ||
      [500, "Something went wrong. Please try again."];

    return res.status(status).json({ error });
  }
}

module.exports = {
  sendMessage,
};
