// A simulated offline LLM engine for the Gemini Clone

// Simple context memory
let conversationContext = [];

const MOCK_DATA = {
  greetings: [
    "Hello! How can I assist you today?", 
    "Hi there! I'm ready to help.", 
    "Greetings! What's on your mind?", 
    "Hello! I am your simulated AI assistant."
  ],
  jokes: [
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "I told my computer I needed a break, and now it won't stop sending me Kit-Kats.",
    "Why did the developer go broke? Because he used up all his cache!",
    "Why do Java developers wear glasses? Because they don't C#!",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem."
  ],
  facts: {
    "capital of france": "The capital of France is Paris.",
    "largest planet": "Jupiter is the largest planet in our solar system.",
    "meaning of life": "The answer to the ultimate question of life, the universe, and everything is 42.",
    "speed of light": "The speed of light in a vacuum is approximately 299,792 kilometers per second.",
    "react": "React is a popular JavaScript library for building user interfaces, maintained by Meta.",
    "gemini": "Gemini is a family of multimodal large language models developed by Google DeepMind."
  },
  codeTemplates: {
    "javascript": "Here is an example in JavaScript:\n\n```javascript\nfunction greet(name) {\n  console.log(`Hello, ${name}!`);\n}\n\ngreet('World');\n```",
    "python": "Here is an example in Python:\n\n```python\ndef greet(name):\n    print(f'Hello, {name}!')\n\ngreet('World')\n```",
    "html": "Here is a basic HTML boilerplate:\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Document</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>\n```",
    "react": "Here is a simple React functional component:\n\n```jsx\nimport React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  \n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}\n\nexport default Counter;\n```"
  }
};

function evaluateMath(expression) {
  try {
    // A safe-ish way to eval simple math by restricting characters
    const sanitized = expression.replace(/[^0-9+\-*/(). ]/g, '');
    if (!sanitized) return null;
    // eslint-disable-next-line
    const result = new Function(`return ${sanitized}`)();
    return `The answer to your math problem is ${result}.`;
  } catch (e) {
    return null;
  }
}

function generateResponse(prompt) {
  const lowerPrompt = prompt.toLowerCase();
  
  // 1. Identity / Capabilities
  if (lowerPrompt.includes("who are you") || lowerPrompt.includes("what are you")) {
    return "I am a simulated AI model built specifically for this Gemini Clone application. I run completely offline in your browser!";
  }
  if (lowerPrompt.includes("what can you do") || lowerPrompt.includes("help")) {
    return "I can answer basic questions, tell jokes, evaluate math expressions, and provide simple code snippets. Try asking me for a joke, or to calculate something!";
  }

  // 2. Math evaluation
  // Look for something like "calculate 5 + 5" or "what is 10 * 20"
  let mathExpression = null;
  const calcMatch = lowerPrompt.match(/(?:calculate|what is|how much is)\s*([0-9\+\-\*\/\s\(\)\.]+)/);
  if (calcMatch && calcMatch[1].trim().length > 0) {
    mathExpression = calcMatch[1];
  } else {
    // raw math string check
    const rawMatch = lowerPrompt.match(/^([0-9\+\-\*\/\s\(\)\.]+)$/);
    if (rawMatch && /[+\-*/]/.test(rawMatch[1])) {
       mathExpression = rawMatch[1];
    }
  }

  if (mathExpression) {
    const mathResult = evaluateMath(mathExpression);
    if (mathResult) return mathResult;
  }

  // 3. Greetings
  if (/^(hi|hello|hey|greetings|good morning|good evening|yo)/.test(lowerPrompt)) {
    return MOCK_DATA.greetings[Math.floor(Math.random() * MOCK_DATA.greetings.length)];
  }

  // 4. Jokes
  if (lowerPrompt.includes("joke") || lowerPrompt.includes("funny") || lowerPrompt.includes("make me laugh")) {
    return MOCK_DATA.jokes[Math.floor(Math.random() * MOCK_DATA.jokes.length)];
  }

  // 5. Code Templates
  if (lowerPrompt.includes("write") || lowerPrompt.includes("code") || lowerPrompt.includes("example") || lowerPrompt.includes("snippet")) {
    if (lowerPrompt.includes("react")) return MOCK_DATA.codeTemplates["react"];
    if (lowerPrompt.includes("python")) return MOCK_DATA.codeTemplates["python"];
    if (lowerPrompt.includes("javascript") || lowerPrompt.includes("js")) return MOCK_DATA.codeTemplates["javascript"];
    if (lowerPrompt.includes("html")) return MOCK_DATA.codeTemplates["html"];
    return "I can generate basic code snippets. Please specify if you want Python, JavaScript, React, or HTML.";
  }

  // 6. Facts Retrieval
  for (const [key, fact] of Object.entries(MOCK_DATA.facts)) {
    if (lowerPrompt.includes(key)) {
      return fact;
    }
  }
  
  // 7. Contextual Memory (basic)
  if (lowerPrompt.includes("what did i just say") || lowerPrompt.includes("my last message")) {
    if (conversationContext.length > 0) {
      return `Your last message to me was: "${conversationContext[conversationContext.length - 1]}"`;
    } else {
      return "I don't have any previous messages in my memory yet.";
    }
  }

  // 8. Fallback text generation based on the prompt's length / words
  const words = prompt.split(' ');
  if (words.length > 5) {
    return `That's an interesting thought! As a offline simulated model, I don't have deep knowledge about "${words.slice(0, 3).join(' ')}...", but I appreciate the complexity of your query. Can I help you with some code or a math problem instead?`;
  }

  return `I'm just a simulated version of Gemini. I understood you said "${prompt}", but I don't have a specific pre-programmed response for that. Try asking for a joke, some HTML code, or calculating some math!`;
}

export default async function runGemini(prompt) {
  // Simulate natural typing/thinking delay with a simulated "loading" feeling
  const delay = Math.random() * 800 + 400; // 400ms to 1200ms
  await new Promise(resolve => setTimeout(resolve, delay));
  
  const response = generateResponse(prompt);
  
  // Add to context right before returning
  conversationContext.push(prompt);
  // Keep context small
  if (conversationContext.length > 10) conversationContext.shift();
  
  return response;
}
