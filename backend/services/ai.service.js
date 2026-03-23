/**
 * AI Service — Writing Session Scoring (DTCS)
 * Provider: OpenRouter
 * Model: Mistral Small 3.1 (free)
 */

const OpenAI = require("openai");
const { query } = require("../config/db");

let openai;
let nextRequestAt = 0;

const MODEL_NAME = process.env.OPENROUTER_MODEL || "openai/gpt-oss-120b:free";
const parsedInterval = parseInt(process.env.AI_MIN_INTERVAL_MS || "", 10);
const defaultIntervalForModel = MODEL_NAME.includes(":free") ? 8000 : 2500;
const REQUEST_MIN_INTERVAL_MS = Number.isFinite(parsedInterval) && parsedInterval > 0
  ? parsedInterval
  : defaultIntervalForModel;
const MAX_RETRIES = parseInt(process.env.AI_MAX_RETRIES || "3", 10);

/**
 * Create OpenRouter client
 */
const getClient = () => {
  if (!openai && process.env.OPENROUTER_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: "https://openrouter.ai/api/v1",
      defaultHeaders: {
        "HTTP-Referer": process.env.APP_URL || "http://localhost:3000",
        "X-OpenRouter-Title": "DTCS",
      },
    });
  }
  return openai;
};

/**
 * Strict evaluation prompt
 */
const SYSTEM_PROMPT = `
You are an expert learning coach.

Evaluate the learner’s writing notes.

Score each dimension from 0–20:
- clarity
- depth
- vocabulary
- structure
- reflection

Return ONLY valid JSON:

{
 "clarity": number,
 "depth": number,
 "vocabulary": number,
 "structure": number,
 "reflection": number,
 "feedback": "short constructive feedback"
}
`;

const parseModelJson = (content) => {
  if (!content || typeof content !== "string") return null;

  try {
    return JSON.parse(content);
  } catch (e) {
    const fenced = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenced?.[1]) {
      try {
        return JSON.parse(fenced[1]);
      } catch (innerErr) {
      }
    }

    const firstBrace = content.indexOf("{");
    const lastBrace = content.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const maybeJson = content.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(maybeJson);
      } catch (innerErr) {
      }
    }
  }

  return null;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForRateLimitSlot = async () => {
  const now = Date.now();
  const waitMs = Math.max(0, nextRequestAt - now);
  nextRequestAt = Math.max(nextRequestAt, now) + REQUEST_MIN_INTERVAL_MS;
  if (waitMs > 0) {
    await sleep(waitMs);
  }
};

const isRateLimitError = (err) => {
  if (!err) return false;
  if (err.status === 429) return true;
  if (err.code === 429) return true;
  const msg = String(err.message || "").toLowerCase();
  return msg.includes("429") || msg.includes("rate limit");
};

/**
 * Score a single writing session
 */
const scoreWritingNotes = async (sessionId, notes, topic) => {
  const client = getClient();
  if (!client) {
    console.log("AI scoring skipped: OPENROUTER_API_KEY is missing");
    return null;
  }

  // Skip very short notes
  if (!notes || notes.trim().split(/\s+/).length < 15) {
    console.log(`AI scoring skipped for session ${sessionId}: notes too short`);
    return null;
  }

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await waitForRateLimitSlot();

      const response = await client.chat.completions.create({
        model: MODEL_NAME,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Topic: ${topic}\n\nNotes:\n${notes.slice(0, 2000)}`,
          },
        ],
        temperature: 0.2,
        max_tokens: 250,
      });

      const content = response?.choices?.[0]?.message?.content || "";
      const raw = parseModelJson(content);
      if (!raw) {
        console.log(`AI JSON parse failed for session ${sessionId} → skipping`);
        return null;
      }

      const keys = ["clarity", "depth", "vocabulary", "structure", "reflection"];

      const scores = {};
      keys.forEach((k) => {
        scores[k] = Math.max(0, Math.min(20, Math.round(raw[k] || 0)));
      });

      const overall = keys.reduce((s, k) => s + scores[k], 0);

      const result = {
        ...scores,
        overall,
        feedback: raw.feedback || "",
        model: MODEL_NAME,
        version: 1,
      };

      await query(
        "UPDATE sessions SET ai_score = $1 WHERE id = $2",
        [JSON.stringify(result), sessionId]
      );

      console.log(`AI score saved for session ${sessionId}: ${overall}/100`);

      return result;
    } catch (err) {
      if (isRateLimitError(err) && attempt < MAX_RETRIES) {
        const backoffMs = Math.min(2000 * (2 ** (attempt - 1)), 12000);
        nextRequestAt = Math.max(nextRequestAt, Date.now() + backoffMs + 1000);
        console.warn(
          `AI rate-limited for session ${sessionId} (attempt ${attempt}/${MAX_RETRIES}); retrying in ${backoffMs}ms`
        );
        await sleep(backoffMs);
        continue;
      }

      console.error(`AI scoring error for session ${sessionId}:`, err.message);
      return null;
    }
  }

  return null;
};

/**
 * Batch scorer (cron / admin trigger)
 */
const batchScoreUnscored = async () => {
  const { rows } = await query(`
     SELECT s.id, s.notes, s.topic
     FROM sessions s
     JOIN skills sk ON sk.id = s.skill_id
     WHERE sk.category = 'writing'
     AND s.ai_score IS NULL
     ORDER BY s.created_at DESC
     LIMIT 50
  `);

  let scored = 0;

  for (const session of rows) {
    const result = await scoreWritingNotes(
      session.id,
      session.notes,
      session.topic
    );

    if (result) scored++;

    // rate limit free model
    await sleep(Math.max(REQUEST_MIN_INTERVAL_MS, 1200));
  }

  return scored;
};

module.exports = {
  scoreWritingNotes,
  batchScoreUnscored,
};