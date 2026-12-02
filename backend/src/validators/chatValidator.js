const { z } = require("zod");
const { countTokens } = require("../services/llmService");

const MAX_MESSAGE_LENGTH = 2000;
const MAX_INPUT_TOKENS = 50;

const sendMessageSchema = z.object({
  conversationId: z.uuid({ error: "conversationId must be a valid UUID" }),
  message: z
    .string({ error: "message must be a string" })
    .trim()
    .min(1, { error: "message cannot be empty" })
    .max(MAX_MESSAGE_LENGTH, {
      error: `message must be at most ${MAX_MESSAGE_LENGTH} characters`,
    })
    .refine((message) => countTokens(message) <= MAX_INPUT_TOKENS, {
      error: "Your message is too long. Please use a shorter prompt.",
    }),
});

module.exports = {
  sendMessageSchema,
};
