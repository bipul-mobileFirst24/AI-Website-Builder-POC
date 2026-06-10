import { useState } from "react";

const EXAMPLES = [
  "A subscription service that delivers fresh, locally-roasted coffee beans to your door every week.",
  "An online platform that connects freelance designers with small businesses needing logos and branding.",
  "A mobile app that helps people track their water intake and build healthy hydration habits.",
];

export default function DescriptionForm({ onGenerate, loading }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    if (value.trim().length < 3 || loading) return;
    onGenerate(value.trim());
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label
        htmlFor="businessDescription"
        className="block text-sm font-semibold text-slate-700"
      >
        Describe your business
      </label>
      <textarea
        id="businessDescription"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        placeholder="e.g. A subscription box that delivers eco-friendly cleaning products every month..."
        className="w-full resize-none rounded-lg border border-slate-300 p-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((ex, i) => (
          <button
            type="button"
            key={i}
            onClick={() => setValue(ex)}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700"
          >
            Example {i + 1}
          </button>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading || value.trim().length < 3}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white shadow transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Generating…
          </>
        ) : (
          "Generate landing page"
        )}
      </button>
    </form>
  );
}
