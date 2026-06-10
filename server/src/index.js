import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB, isDBConnected } from "./db.js";
import { sitesRouter } from "./routes/sites.js";

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    db: isDBConnected() ? "connected" : "disconnected",
    ai: process.env.OPENAI_API_KEY ? "configured" : "mock",
  });
});

app.use("/api", sitesRouter);

async function start() {
  try {
    await connectDB(process.env.MONGODB_URI);
  } catch (err) {
    console.warn(
      `[server] MongoDB unavailable (${err.message}). Continuing without persistence.`
    );
  }

  app.listen(PORT, () => {
    console.log(`[server] listening on http://localhost:${PORT}`);
  });
}

start();
