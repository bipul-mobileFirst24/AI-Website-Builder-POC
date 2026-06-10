import { useState } from "react";
import DescriptionForm from "./components/DescriptionForm.jsx";
import Preview from "./components/Preview.jsx";
import SeoPanel from "./components/SeoPanel.jsx";
import { generateSite } from "./api.js";
import { exportSite } from "./export/exportZip.js";

export default function App() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState({ model: "", persisted: false });
  const [exporting, setExporting] = useState(false);

  async function handleGenerate(businessDescription) {
    setLoading(true);
    setError("");
    try {
      const data = await generateSite(businessDescription);
      setContent(data.content);
      setMeta({ model: data.model, persisted: data.persisted });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleExport(target) {
    if (!content) return;
    setExporting(true);
    try {
      await exportSite(content, target);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
            <div>
              <h1 className="text-lg font-bold leading-tight">
                AI Website Builder
              </h1>
              <p className="text-xs text-slate-500">
                Describe it. Generate it. Export it.
              </p>
            </div>
          </div>
          {meta.model && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              {meta.model === "mock" ? "mock mode" : `model: ${meta.model}`}
              {meta.persisted ? " · saved" : ""}
            </span>
          )}
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[380px_1fr]">
        {/* Control panel */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <DescriptionForm onGenerate={handleGenerate} loading={loading} />
            {error && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>

          {content && (
            <>
              <SeoPanel seo={content.seo} />

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Export code
                </h3>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleExport("both")}
                    disabled={exporting}
                    className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                  >
                    {exporting ? "Preparing…" : "Download React + Next.js (.zip)"}
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleExport("react")}
                      disabled={exporting}
                      className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 disabled:opacity-50"
                    >
                      React only
                    </button>
                    <button
                      onClick={() => handleExport("next")}
                      disabled={exporting}
                      className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 disabled:opacity-50"
                    >
                      Next.js only
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </aside>

        {/* Preview */}
        <section>
          {content ? (
            <Preview content={content} />
          ) : (
            <div className="flex h-full min-h-[60vh] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/50 p-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5L13 3z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-slate-800">
                Your landing page will appear here
              </h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Describe your business on the left and click{" "}
                <span className="font-medium">Generate landing page</span> to see
                an AI-crafted hero, features, FAQs, and SEO metadata.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
