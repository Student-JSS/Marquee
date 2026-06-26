import "dotenv/config";
import { z } from "zod";
import { ChatPromptTemplate } from "@langchain/core/prompts";

// ---- Zod schema for structured movie recommendations ----
const MovieSchema = z.object({
  title: z.string().describe("The movie title"),
  year: z.number().describe("Release year"),
  genres: z.array(z.string()).describe("1-3 genres, e.g. ['Romance', 'Drama']"),
  rating: z.number().describe("An estimated IMDb-style rating out of 10, e.g. 7.8"),
  cast: z.array(z.string()).describe("2-3 lead actor names"),
  whyItMatches: z
    .string()
    .describe(
      "2-3 sentence personalized explanation of why this movie fits the user's mood/genre/prompt"
    ),
});

const RecommendationSchema = z.object({
  recommendations: z.array(MovieSchema),
});

// ---- Pick whichever LLM provider has an API key configured ----
async function getModel() {
  if (process.env.GOOGLE_API_KEY) {
    const { ChatGoogleGenerativeAI } = await import("@langchain/google-genai");
    return new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      temperature: 0.8,
      apiKey: process.env.GOOGLE_API_KEY,
    });
  }

  if (process.env.OPENAI_API_KEY) {
    const { ChatOpenAI } = await import("@langchain/openai");
    return new ChatOpenAI({
      model: "gpt-4o-mini",
      temperature: 0.8,
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  throw new Error(
    "No LLM API key found. Set GOOGLE_API_KEY or OPENAI_API_KEY in backend/.env"
  );
}

const promptTemplate = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a knowledgeable, friendly film curator AI inside a movie recommendation app.
Recommend REAL movies that actually exist (correct titles, years, cast).
Always tailor the "whyItMatches" explanation specifically to the user's stated mood, prompt, and genre preference.
Avoid duplicate titles. Vary decades and well-known + slightly lesser-known picks where it fits the request.`,
  ],
  [
    "human",
    `User request: "{moodPrompt}"
Preferred genre: {genre}
Preferred mood: {mood}
Number of movies to recommend: {count}

Return exactly {count} movie recommendations matching this request.`,
  ],
]);

export async function getMovieRecommendations({ moodPrompt, genre, mood, count }) {
  const model = await getModel();
  const structuredModel = model.withStructuredOutput(RecommendationSchema, {
    name: "movie_recommendations",
  });

  const chain = promptTemplate.pipe(structuredModel);

  const result = await chain.invoke({
    moodPrompt: moodPrompt || "Surprise me with something great",
    genre: genre || "Any",
    mood: mood || "Any",
    count,
  });

  return result.recommendations;
}
