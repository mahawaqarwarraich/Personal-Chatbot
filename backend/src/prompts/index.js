// Builds the system prompt once at startup by placing mahaInfo.md inside systemPrompt.md.
// Throws on startup if a file is missing or the placeholder is gone, instead of silently
// sending the LLM an incomplete prompt.
const fs = require("fs");
const path = require("path");

const MAHA_INFO_PLACEHOLDER = "{{MAHA_INFO}}";

function readPromptFile(fileName) {
  return fs.readFileSync(path.join(__dirname, fileName), "utf8").trim();
}

function buildSystemPrompt() {
  const template = readPromptFile("systemPrompt.md");
  const mahaInfo = readPromptFile("mahaInfo.md");

  if (!template.includes(MAHA_INFO_PLACEHOLDER)) {
    throw new Error(`systemPrompt.md must contain the ${MAHA_INFO_PLACEHOLDER} placeholder`);
  }

  if (!mahaInfo) {
    throw new Error("mahaInfo.md is empty");
  }

  return template.replace(MAHA_INFO_PLACEHOLDER, () => mahaInfo);
}

const SYSTEM_PROMPT = buildSystemPrompt();

module.exports = {
  SYSTEM_PROMPT,
};
