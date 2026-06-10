import mongoose from "mongoose";

const { Schema } = mongoose;

const featureSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: "" },
  },
  { _id: false }
);

const faqSchema = new Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const seoSchema = new Schema(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    keywords: { type: [String], default: [] },
  },
  { _id: false }
);

const heroSchema = new Schema(
  {
    headline: { type: String, default: "" },
    subheadline: { type: String, default: "" },
    ctaText: { type: String, default: "Get Started" },
  },
  { _id: false }
);

const siteSchema = new Schema(
  {
    businessDescription: { type: String, required: true },
    businessName: { type: String, default: "" },
    tagline: { type: String, default: "" },
    hero: { type: heroSchema, default: () => ({}) },
    features: { type: [featureSchema], default: [] },
    faqs: { type: [faqSchema], default: [] },
    seo: { type: seoSchema, default: () => ({}) },
    model: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Site = mongoose.model("Site", siteSchema);
