// App-wide settings. Change copy and limits here instead of inside components.
export const APP_NAME = "Maha Chatbot";
export const WELCOME_TITLE = "What would you like to know about Maha?";
export const INPUT_PLACEHOLDER = "Ask anything about Maha";
export const DISCLAIMER = "Responses are AI-generated and may not always be accurate.";

// Keep in sync with MAX_MESSAGE_LENGTH in backend/src/validators/chatValidator.js
export const MAX_MESSAGE_LENGTH = 2000;

export const CONVERSATION_TITLE_LENGTH = 40;

export const SUGGESTED_PROMPTS = [
  { title: "Say hi 👋", prompt: "Hey Maha! Tell me a little about yourself." },
  { title: "Fun stuff", prompt: "What do you love doing when you're not coding?" },
  { title: "Tech talk", prompt: "What's your favorite tech stack, and why do you enjoy it?" },
  { title: "Something cool", prompt: "What's the coolest thing you've ever built?" },
];
