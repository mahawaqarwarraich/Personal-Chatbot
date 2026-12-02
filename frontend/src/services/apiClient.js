// Generic JSON HTTP client. Knows nothing about chat; feature services build on it.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

// Slightly longer than the backend's 30s LLM timeout, so the backend's own error arrives first
const REQUEST_TIMEOUT_MS = 35000;

export class ApiError extends Error {
  constructor(message, { status = null, details = [] } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export async function postJson(path, body) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    if (err.name === "TimeoutError") {
      throw new ApiError("The server took too long to respond. Please try again.");
    }
    throw new ApiError("Can't reach the server. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Backend errors look like { error, details?: [{ field, message }] }
    const message = data?.details?.[0]?.message || data?.error || "Something went wrong. Please try again.";
    throw new ApiError(message, { status: response.status, details: data?.details ?? [] });
  }

  if (data === null) {
    throw new ApiError("The server sent an invalid response. Please try again.", {
      status: response.status,
    });
  }

  return data;
}
