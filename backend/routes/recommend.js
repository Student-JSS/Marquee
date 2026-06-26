import express from "express";
import { getMovieRecommendations } from "../services/langchainService.js";

const router = express.Router();

router.post("/recommend", async (req, res) => {
  try {
    const { moodPrompt, genre, mood, count } = req.body;

    const safeCount = Math.min(Math.max(Number(count) || 5, 1), 10);

    const recommendations = await getMovieRecommendations({
      moodPrompt,
      genre,
      mood,
      count: safeCount,
    });

    res.json({ success: true, recommendations });
  } catch (err) {
    console.error("Recommendation error:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Something went wrong generating recommendations.",
    });
  }
});

export default router;
