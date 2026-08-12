import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client (server-side only)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Physics Quiz App API" });
});

// Dynamic AI Quiz Generation Endpoint
app.post("/api/quiz/generate", async (req, res) => {
  try {
    const { topic = "Physics", difficulty = "medium", count = 5 } = req.body;

    const numQuestions = Math.min(Math.max(Number(count) || 5, 3), 10);

    const prompt = `Generate a high-quality science/physics quiz with exactly ${numQuestions} multiple-choice questions on the topic: "${topic}".
Difficulty level: ${difficulty}.
For each question:
- Provide 4 distinct answer options.
- Specify the correct answer index (0, 1, 2, or 3).
- Provide a clear, educational scientific explanation for the correct answer.
- Provide a helpful, clever hint or clue that guides the user towards the concept without revealing the answer.
- Optionally provide a concise physics formula or equation relevant to the question if applicable.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert physics and science educator creating accurate, engaging, multiple-choice quiz questions with hints.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The physics question prompt" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of exactly 4 choices",
              },
              correctAnswerIndex: {
                type: Type.INTEGER,
                description: "0-based index of the correct answer (0 to 3)",
              },
              explanation: {
                type: Type.STRING,
                description: "Scientific explanation of why the answer is correct",
              },
              hint: {
                type: Type.STRING,
                description: "A subtle clue or concept hint to assist the user without giving away the answer",
              },
              formula: {
                type: Type.STRING,
                description: "Optional key formula or equation related to the topic",
              },
            },
            required: ["question", "options", "correctAnswerIndex", "explanation", "hint"],
          },
        },
      },
    });

    if (!response.text) {
      return res.status(500).json({ error: "No response generated from Gemini API" });
    }

    const rawData = JSON.parse(response.text);

    // Format output with unique IDs and metadata
    const formattedQuestions = rawData.map((q: any, idx: number) => ({
      id: `ai_${Date.now()}_${idx}`,
      question: q.question,
      options: q.options,
      correctAnswerIndex: Math.min(Math.max(Number(q.correctAnswerIndex) || 0, 0), 3),
      explanation: q.explanation,
      hint: q.hint || "Think about the fundamental physics principles governing this phenomenon.",
      formula: q.formula || undefined,
      category: topic,
      difficulty: difficulty,
    }));

    return res.json({ success: true, questions: formattedQuestions });
  } catch (err: any) {
    console.error("Error generating AI quiz:", err);
    return res.status(500).json({
      success: false,
      error: err.message || "Failed to generate AI quiz questions",
    });
  }
});

async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
