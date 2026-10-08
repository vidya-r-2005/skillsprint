const { GoogleGenAI } = require("@google/genai");

const CANDIDATE_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.6-flash",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isTransientError = (error) => {
  if (!error) return false;
  const status = error.status || error.code || error.statusCode;
  if (status === 503 || status === 429 || status === 500 || status === 502 || status === 504) {
    return true;
  }
  const msg = (error.message || "").toLowerCase();
  return (
    msg.includes("high demand") ||
    msg.includes("unavailable") ||
    msg.includes("overloaded") ||
    msg.includes("rate limit") ||
    msg.includes("quota") ||
    msg.includes("etimedout") ||
    msg.includes("econnreset") ||
    msg.includes("fetch failed")
  );
};

const generateWithRetryAndFallback = async (ai, requestConfig, promptContents) => {
  let lastError = null;

  for (const modelName of CANDIDATE_MODELS) {
    console.log(`[aiService] Attempting generation with model: ${modelName}`);

    const maxAttempts = 3;
    let baseDelay = 800; // ms

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          config: requestConfig,
          contents: promptContents,
        });

        if (response && response.text) {
          console.log(`[aiService] Generation succeeded using model: ${modelName}`);
          return response;
        }
      } catch (err) {
        lastError = err;
        const status = err.status || err.code;
        console.warn(
          `[aiService] Model '${modelName}' attempt ${attempt}/${maxAttempts} failed (status ${status}): ${err.message}`
        );

        if (!isTransientError(err)) {
          // Non-transient error (e.g. invalid request or bad key), break retries for this model
          break;
        }

        if (attempt < maxAttempts) {
          const delay = baseDelay * Math.pow(2, attempt - 1);
          console.log(`[aiService] Retrying '${modelName}' in ${delay}ms...`);
          await sleep(delay);
        }
      }
    }

    console.warn(`[aiService] Model '${modelName}' failed all retry attempts. Trying next fallback model...`);
  }

  throw lastError || new Error("All AI models are currently experiencing high demand. Please try again in a moment.");
};

const generateRoadmapContent = async (goal, durationDays) => {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error("AI roadmap generation is not configured.");
    error.code = "AI_NOT_CONFIGURED";
    throw error;
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const maxWeeks = Math.max(1, Math.ceil(durationDays / 7));
  const taskCount = Math.min(
    durationDays,
    Math.max(15, Math.min(45, Math.ceil(durationDays / 2)))
  );

  const requestConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: "OBJECT",
      properties: {
        roadmap: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING" },
            description: { type: "STRING" },
          },
          required: ["title", "description"],
        },
        milestones: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              description: { type: "STRING" },
              weekNumber: { type: "INTEGER" },
            },
            required: ["title", "description", "weekNumber"],
          },
        },
        tasks: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              description: { type: "STRING" },
              priority: {
                type: "STRING",
                enum: ["High", "Medium", "Low"],
              },
              dayNumber: { type: "INTEGER" },
            },
            required: ["title", "description", "priority", "dayNumber"],
          },
        },
        resources: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              description: { type: "STRING" },
              url: { type: "STRING" },
              type: {
                type: "STRING",
                enum: ["Article", "Video", "Course", "Documentation", "Book", "Practice", "Other"],
              },
            },
            required: ["title", "description", "url", "type"],
          },
        },
      },
      required: ["roadmap", "milestones", "tasks", "resources"],
    },
    maxOutputTokens: 16000,
  };

  const promptContents = `Create a realistic, structured learning plan for this goal.

Goal: ${goal.title}
Description: ${goal.description || "Not provided"}
Goal type: ${goal.goalType}
Current level: ${goal.currentLevel}
Learning style: ${goal.learningStyle || "Mixed"}
Available study time: ${goal.dailyStudyHours} hours per day
Target duration: ${durationDays} days

Return ONLY JSON matching the requested schema.
Create 3 to 8 major milestones in logical learning order. Each milestone weekNumber must be an integer between 1 and ${maxWeeks}.
Create around ${taskCount} distinct, actionable learning tasks. Tasks should progress through the milestones and be distributed across the full target period. Each dayNumber must be an integer between 1 and ${durationDays}. Choose only High, Medium, or Low for priority.
Create 3 to 5 curated learning resources (tutorials, videos, documentation links) with real web links (e.g., https://developer.mozilla.org, https://react.dev, https://youtube.com) relevant to this goal. Do not return markdown or additional properties.`;

  const response = await generateWithRetryAndFallback(ai, requestConfig, promptContents);

  if (!response || !response.text) {
    throw new Error("AI service returned an empty response.");
  }

  try {
    return JSON.parse(response.text);
  } catch (parseError) {
    console.error("[aiService] Failed to parse JSON from AI response:", response.text);
    throw new Error("AI service returned invalid JSON structure.");
  }
};

const generateQuizContent = async (goal, milestone) => {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error("AI quiz generation is not configured.");
    error.code = "AI_NOT_CONFIGURED";
    throw error;
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const requestConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: "OBJECT",
      properties: {
        quizTitle: { type: "STRING" },
        questions: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              question: { type: "STRING" },
              options: {
                type: "ARRAY",
                items: { type: "STRING" },
              },
              correctOptionIndex: { type: "INTEGER" },
              explanation: { type: "STRING" },
            },
            required: ["question", "options", "correctOptionIndex", "explanation"],
          },
        },
      },
      required: ["quizTitle", "questions"],
    },
    maxOutputTokens: 8000,
  };

  const promptContents = `Create an interactive 3-question multiple choice quiz to test the user's knowledge on this milestone.

Goal: ${goal.title}
Milestone Title: ${milestone.title}
Milestone Description: ${milestone.description || "N/A"}
Level: ${goal.currentLevel}

Return ONLY JSON matching the requested schema. Provide 3 clear questions. Each question must have exactly 4 options. correctOptionIndex must be 0, 1, 2, or 3. Provide a clear 1-sentence explanation for the answer.`;

  const response = await generateWithRetryAndFallback(ai, requestConfig, promptContents);

  if (!response || !response.text) {
    throw new Error("AI service returned an empty quiz response.");
  }

  try {
    return JSON.parse(response.text);
  } catch (parseError) {
    console.error("[aiService] Failed to parse quiz JSON:", response.text);
    throw new Error("AI service returned invalid quiz JSON.");
  }
};

const generateSuggestedResourcesContent = async (goal) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const requestConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: "OBJECT",
      properties: {
        resources: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              description: { type: "STRING" },
              url: { type: "STRING" },
              type: {
                type: "STRING",
                enum: ["Article", "Video", "Course", "Documentation", "Book", "Practice", "Other"],
              },
            },
            required: ["title", "description", "url", "type"],
          },
        },
      },
      required: ["resources"],
    },
    maxOutputTokens: 8000,
  };

  const promptContents = `Suggest 4 to 6 top-tier, real learning resources for the following user goal:
Goal Title: ${goal.title}
Category: ${goal.category || "General"}
Level: ${goal.currentLevel || "Beginner"}

Include real documentation URLs, famous course platforms (Coursera, Udemy, YouTube, GeeksForGeeks, LeetCode, MDN, etc.), or official documentation.
Return JSON matching the requested schema.`;

  const response = await generateWithRetryAndFallback(ai, requestConfig, promptContents);

  if (!response || !response.text) {
    throw new Error("AI service returned an empty resource suggestion response.");
  }

  try {
    return JSON.parse(response.text);
  } catch (parseError) {
    console.error("[aiService] Failed to parse resources JSON:", response.text);
    throw new Error("AI service returned invalid resources JSON.");
  }
};

const summarizeNoteContent = async (title, content) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const requestConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: "OBJECT",
      properties: {
        overview: { type: "STRING" },
        keyTakeaways: {
          type: "ARRAY",
          items: { type: "STRING" },
        },
      },
      required: ["overview", "keyTakeaways"],
    },
    maxOutputTokens: 4000,
  };

  const promptContents = `Summarize the following study note and extract 3-5 bulleted key takeaways.
Note Title: ${title || "Untitled Note"}
Note Content:
${content || "No content provided."}

Return JSON matching the schema.`;

  const response = await generateWithRetryAndFallback(ai, requestConfig, promptContents);

  if (!response || !response.text) {
    throw new Error("AI service returned an empty note summary response.");
  }

  try {
    return JSON.parse(response.text);
  } catch (parseError) {
    console.error("[aiService] Failed to parse note summary JSON:", response.text);
    throw new Error("AI service returned invalid note summary JSON.");
  }
};

const generateFlashcardsContent = async (title, content) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const requestConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: "OBJECT",
      properties: {
        flashcards: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              question: { type: "STRING" },
              answer: { type: "STRING" },
            },
            required: ["question", "answer"],
          },
        },
      },
      required: ["flashcards"],
    },
    maxOutputTokens: 4000,
  };

  const promptContents = `Create 4 to 6 front/back flashcards for active recall study based on this note.
Note Title: ${title || "Study Note"}
Note Content:
${content || "No content provided."}

Each question should test a key concept. Each answer should be concise and clear.
Return JSON matching the schema.`;

  const response = await generateWithRetryAndFallback(ai, requestConfig, promptContents);

  if (!response || !response.text) {
    throw new Error("AI service returned an empty flashcards response.");
  }

  try {
    return JSON.parse(response.text);
  } catch (parseError) {
    console.error("[aiService] Failed to parse flashcards JSON:", response.text);
    throw new Error("AI service returned invalid flashcards JSON.");
  }
};

module.exports = {
  generateRoadmapContent,
  generateQuizContent,
  generateSuggestedResourcesContent,
  summarizeNoteContent,
  generateFlashcardsContent,
  generateWithRetryAndFallback,
};




