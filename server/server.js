
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://briefready-ashy-nu.vercel.app"
  ]
}));
app.use(express.json({ limit: "20kb" }));

if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in .env file");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const responseSchema = {
  type: "OBJECT",
  properties: {
    confirmed: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    unclear: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    missing: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    checklist: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    questions: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: ["confirmed", "unclear", "missing", "checklist", "questions"],
  propertyOrdering: ["confirmed", "unclear", "missing", "checklist", "questions"],
};

app.post("/api/analyse", async (req, res) => {
  try {
    const request = req.body?.request;

    if (typeof request !== "string" || !request.trim()) {
      return res.status(400).json({ error: "Please enter a project request." });
    }

    if (request.length > 10000) {
      return res.status(400).json({ error: "Please keep the request under 10,000 characters." });
    }

    
const prompt = `
You are BriefReady, an expert project requirements analyst.

Your job is to transform a client's natural-language request into a clear, accurate and editable project brief.

CRITICAL RULES:

1. Never invent requirements, facts, dates, budgets, features or preferences.
2. Separate what the client explicitly stated from what you infer.
3. Every confirmed requirement must include the exact supporting phrase from the client's request.
4. A confirmed goal is not the same as a confirmed technical solution.
   Example:
   - Confirmed goal: Help everyone stay informed.
   - Unconfirmed solution: Website, mobile app, newsletter or another medium.
5. Put vague, subjective or ambiguous statements in unclear.
6. Explain exactly what needs clarification.
7. Include only relevant missing decisions. Do not generate a generic list of missing items for every project.
8. Distinguish project delivery deadline from event dates, launch dates or other milestones.
9. Do not list alternative solutions as separate required deliverables.
10. Suggested deliverables must be labelled:
   "Suggested — confirm with client:"
11. Questions must be concise, non-duplicative and prioritised.
12. Prefix every question with one of these labels:
   [Essential], [Important], or [Optional].

ANALYSIS GUIDANCE:

CONFIRMED:
Extract explicit goals, requested functions, deliverables, constraints and preferences.
Quote their supporting wording.

UNCLEAR:
Identify ambiguous goals, subjective descriptions, unclear scope and unspecified methods.
Explain what the client needs to clarify.

MISSING:
Identify decisions necessary to plan the project.
Include separate dates where relevant:
- Project delivery deadline
- Event or activity dates
Do not assume either date.

CHECKLIST:
Suggest practical deliverables that fit the confirmed goals.
Do not include mutually exclusive platforms as though all are required.
Clearly mark unconfirmed suggestions.

QUESTIONS:
Ask the most important questions first.
Essential = blocks understanding or starting the project.
Important = needed for planning and scope.
Optional = useful but not immediately necessary.
Avoid asking questions whose answers are already explicit.

Return only the requested structured JSON.

CLIENT REQUEST:
${request}
`;


    let response;
let lastError;

for (let attempt = 0; attempt < 3; attempt++) {
  try {
    response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: responseSchema,
      },
    });

    break;
  } catch (error) {
    lastError = error;

    const message = String(error.message || error);

    if (
      !message.includes("503") &&
      !message.includes("UNAVAILABLE")
    ) {
      throw error;
    }

    if (attempt < 2) {
      await new Promise(resolve =>
        setTimeout(resolve, 2000 * (attempt + 1))
      );
    }
  }
}

if (!response) {
  throw lastError || new Error("AI service unavailable.");
}

    const result = JSON.parse(response.text);

    const fields = ["confirmed", "unclear", "missing", "checklist", "questions"];
    for (const field of fields) {
      if (!Array.isArray(result[field]) || !result[field].every(item => typeof item === "string")) {
        throw new Error("The AI returned an invalid analysis format.");
      }
    }

    return res.json({
      original: request,
      ...result,
    });
  } catch (error) {
    console.error("Analysis error:", error.message);
    return res.status(500).json({
      error: "BriefReady could not analyse this request. Please try again.",
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "BriefReady server is running" });
});

app.listen(PORT, () => {
  console.log(`BriefReady server running at http://localhost:${PORT}`);
});
