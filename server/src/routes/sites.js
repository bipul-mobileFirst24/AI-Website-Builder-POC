import { Router } from "express";
import { generateSiteContent } from "../services/openai.js";
import { Site } from "../models/Site.js";
import { isDBConnected } from "../db.js";

export const sitesRouter = Router();

/**
 * POST /api/generate
 * Body: { businessDescription: string }
 * Generates landing-page content and (when DB is available) persists it.
 */
sitesRouter.post("/generate", async (req, res) => {
  const { businessDescription } = req.body || {};

  if (
    !businessDescription ||
    typeof businessDescription !== "string" ||
    businessDescription.trim().length < 3
  ) {
    return res.status(400).json({
      error: "businessDescription is required (min 3 characters).",
    });
  }

  try {
    const { content, model } = await generateSiteContent(
      businessDescription.trim()
    );

    let saved = null;
    if (isDBConnected()) {
      saved = await Site.create({
        businessDescription: businessDescription.trim(),
        model,
        ...content,
      });
    }

    return res.json({
      id: saved?._id || null,
      persisted: Boolean(saved),
      model,
      content,
    });
  } catch (err) {
    console.error("[generate] error:", err);
    return res
      .status(502)
      .json({ error: err.message || "Failed to generate content." });
  }
});

/**
 * GET /api/sites - list recently generated sites (newest first).
 */
sitesRouter.get("/sites", async (_req, res) => {
  if (!isDBConnected()) {
    return res.json({ sites: [], persisted: false });
  }
  const sites = await Site.find().sort({ createdAt: -1 }).limit(50).lean();
  return res.json({ sites, persisted: true });
});

/**
 * GET /api/sites/:id - fetch a single saved site.
 */
sitesRouter.get("/sites/:id", async (req, res) => {
  if (!isDBConnected()) {
    return res.status(503).json({ error: "Database not available." });
  }
  try {
    const site = await Site.findById(req.params.id).lean();
    if (!site) return res.status(404).json({ error: "Site not found." });
    return res.json({ site });
  } catch (err) {
    return res.status(400).json({ error: "Invalid site id." });
  }
});
