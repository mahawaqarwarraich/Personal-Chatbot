// The ONLY file that knows which LLM provider is used.
// To switch provider, rewrite this file so generateReply() keeps the same
// signature, return shape ({ text, truncated }) and throws LLMError,
// and countTokens() uses that provider's tokenizer.
const OpenAI = require("openai");
const { getEncoding } = require("js-tiktoken");
const { LLMError, LLM_ERROR_CODES } = require("./llmError");

// gpt-6-luna is a reasoning model, so `temperature` is not sent.
const MODEL = "gpt-6-luna";
const MAX_OUTPUT_TOKENS = 250; // safety net; the system prompt asks for 5 sentences
// "none" skips hidden reasoning, so all output tokens go to the visible answer.
const REASONING_EFFORT = "none";
const REQUEST_TIMEOUT_MS = 30000;
const MAX_RETRIES = 0;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  timeout: REQUEST_TIMEOUT_MS,
  maxRetries: MAX_RETRIES,
});

// o200k_base is the tokenizer of recent OpenAI models. Counted locally, so no API call.
const tokenizer = getEncoding("o200k_base");

function countTokens(text) {
  return tokenizer.encode(text).length;
}

function toLLMError(err) {
  if (err instanceof LLMError) {
    return err;
  }

  if (err instanceof OpenAI.APIConnectionTimeoutError) {
    return new LLMError(LLM_ERROR_CODES.TIMEOUT, "LLM request timed out", err);
  }

  if (err instanceof OpenAI.APIConnectionError) {
    return new LLMError(LLM_ERROR_CODES.UNAVAILABLE, "Could not reach LLM provider", err);
  }

  if (err instanceof OpenAI.RateLimitError) {
    // insufficient_quota is a billing problem, retrying won't fix it
    if (err.code === "insufficient_quota") {
      return new LLMError(LLM_ERROR_CODES.UNAVAILABLE, "LLM quota exceeded", err);
    }
    return new LLMError(LLM_ERROR_CODES.RATE_LIMITED, "LLM rate limit hit", err);
  }

  if (
    err instanceof OpenAI.AuthenticationError ||
    err instanceof OpenAI.PermissionDeniedError
  ) {
    return new LLMError(LLM_ERROR_CODES.MISCONFIGURED, "LLM credentials are invalid", err);
  }

  if (err instanceof OpenAI.InternalServerError) {
    return new LLMError(LLM_ERROR_CODES.UNAVAILABLE, "LLM provider is having issues", err);
  }

  return new LLMError(LLM_ERROR_CODES.PROVIDER_ERROR, "LLM request failed", err);
}

// messages: [{ role: "user" | "assistant", content: string }], oldest first
// systemPrompt: instructions the model follows for the whole conversation
async function generateReply(messages, { systemPrompt } = {}) {
  try {
    const response = await client.responses.create({
      model: MODEL,
      instructions: systemPrompt,
      input: messages,
      max_output_tokens: MAX_OUTPUT_TOKENS,
      reasoning: { effort: REASONING_EFFORT },
      store: false, // don't keep conversations on OpenAI's side
    });

    const text = response.output_text?.trim();

    if (!text) {
      throw new LLMError(LLM_ERROR_CODES.EMPTY_RESPONSE, "LLM returned an empty response");
    }

    return {
      text,
      truncated:
        response.status === "incomplete" &&
        response.incomplete_details?.reason === "max_output_tokens",
    };
  } catch (err) {
    throw toLLMError(err);
  }
}

module.exports = {
  generateReply,
  countTokens,
};
