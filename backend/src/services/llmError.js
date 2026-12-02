// Provider-agnostic error thrown by llmService.
// The controller only knows these codes, never a specific provider's errors.
const LLM_ERROR_CODES = {
  TIMEOUT: "TIMEOUT", // provider took too long
  UNAVAILABLE: "UNAVAILABLE", // network failure, provider down, or out of quota
  RATE_LIMITED: "RATE_LIMITED", // too many requests, retry later
  MISCONFIGURED: "MISCONFIGURED", // bad/missing API key, no access to model
  EMPTY_RESPONSE: "EMPTY_RESPONSE", // provider returned no text
  PROVIDER_ERROR: "PROVIDER_ERROR", // any other error from the provider
};

class LLMError extends Error {
  constructor(code, message, cause) {
    super(message);
    this.name = "LLMError";
    this.code = code;
    this.cause = cause;
  }
}

module.exports = {
  LLMError,
  LLM_ERROR_CODES,
};
