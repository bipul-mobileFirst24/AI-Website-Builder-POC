import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert conversion copywriter and SEO specialist.
Given a short business description, produce polished marketing copy for a single
landing page. Be specific, benefit-driven, and concise. Avoid placeholder text.
Respond with STRICT JSON only, matching exactly this shape:

{
  "businessName": string,            // a short, brandable name for the business
  "tagline": string,                 // one-line positioning statement
  "hero": {
    "headline": string,              // <= 10 words, attention grabbing
    "subheadline": string,           // 1-2 sentences expanding on the headline
    "ctaText": string                // call-to-action button text, 2-4 words
  },
  "features": [                       // exactly 4 items
    { "title": string, "description": string, "icon": string }
  ],
  "faqs": [                           // exactly 5 items
    { "question": string, "answer": string }
  ],
  "seo": {
    "title": string,                 // <= 60 chars, SEO page title
    "description": string,           // <= 160 chars, meta description
    "keywords": [string]             // 5-8 relevant keywords
  }
}

For each feature "icon", choose ONE short keyword from this set that best matches:
"bolt", "shield", "chart", "sparkles", "rocket", "globe", "clock", "heart",
"users", "lock", "star", "cog".`;

/**
 * Deterministic mock used when no OPENAI_API_KEY is configured, so the app
 * remains testable without consuming API credits.
 */
function mockContent(businessDescription) {
  const name =
    businessDescription.trim().split(/\s+/).slice(0, 2).join(" ") || "Acme";
  const brand = name.replace(/[^a-zA-Z0-9 ]/g, "");
  return {
    businessName: brand.length ? `${brand} Co` : "Acme Co",
    tagline: `Helping you with ${businessDescription.trim() || "your goals"}.`,
    hero: {
      headline: "Build Something People Love",
      subheadline: `A modern solution for ${
        businessDescription.trim() || "your business"
      }, ready to launch today.`,
      ctaText: "Get Started",
    },
    features: [
      {
        title: "Lightning Fast",
        description: "Get up and running in minutes with zero hassle.",
        icon: "bolt",
      },
      {
        title: "Secure by Default",
        description: "Your data is protected with industry-grade security.",
        icon: "shield",
      },
      {
        title: "Insightful Analytics",
        description: "Make smarter decisions with clear, actionable data.",
        icon: "chart",
      },
      {
        title: "Delightful Experience",
        description: "A polished interface your customers will enjoy using.",
        icon: "sparkles",
      },
    ],
    faqs: [
      {
        question: "How does it work?",
        answer:
          "Describe your business and we generate a complete landing page for you.",
      },
      {
        question: "Do I need a credit card to start?",
        answer: "No, you can get started for free without a credit card.",
      },
      {
        question: "Can I export the code?",
        answer: "Yes, you can export to React or Next.js with one click.",
      },
      {
        question: "Is my data safe?",
        answer: "Absolutely. We follow industry best practices for security.",
      },
      {
        question: "Can I customize the content?",
        answer: "Yes, every section is fully editable before you export.",
      },
    ],
    seo: {
      title: `${brand || "Acme"} | Modern Landing Page`,
      description: `Discover ${
        businessDescription.trim() || "our product"
      } — a modern solution built to help you grow.`,
      keywords: ["landing page", "business", "modern", "startup", "growth"],
    },
  };
}

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

/**
 * Generate structured landing-page content for a business description.
 * Falls back to a deterministic mock when no API key is configured.
 */
export async function generateSiteContent(businessDescription) {
  const client = getClient();
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  if (!client) {
    console.warn(
      "[openai] OPENAI_API_KEY not set — returning mock content. Set the key to use real AI generation."
    );
    return { content: mockContent(businessDescription), model: "mock" };
  }

  const completion = await client.chat.completions.create({
    model,
    temperature: 0.8,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Business description: ${businessDescription}`,
      },
    ],
  });

  const raw = completion.choices?.[0]?.message?.content || "{}";
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error("OpenAI returned invalid JSON");
  }

  return { content: normalizeContent(parsed), model };
}

/**
 * Defensive normalization so the frontend always receives a consistent shape,
 * even if the model omits a field.
 */
function normalizeContent(c = {}) {
  return {
    businessName: c.businessName || "",
    tagline: c.tagline || "",
    hero: {
      headline: c.hero?.headline || "",
      subheadline: c.hero?.subheadline || "",
      ctaText: c.hero?.ctaText || "Get Started",
    },
    features: Array.isArray(c.features)
      ? c.features.map((f) => ({
          title: f?.title || "",
          description: f?.description || "",
          icon: f?.icon || "star",
        }))
      : [],
    faqs: Array.isArray(c.faqs)
      ? c.faqs.map((f) => ({
          question: f?.question || "",
          answer: f?.answer || "",
        }))
      : [],
    seo: {
      title: c.seo?.title || "",
      description: c.seo?.description || "",
      keywords: Array.isArray(c.seo?.keywords) ? c.seo.keywords : [],
    },
  };
}
