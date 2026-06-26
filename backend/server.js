import "dotenv/config";
import express from "express";
import cors from "cors";
import recommendRouter from "./routes/recommend.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", recommendRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎬 AI Movie Recs backend running on http://localhost:${PORT}`);
});
