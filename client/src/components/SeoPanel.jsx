/**
 * Displays the generated SEO metadata in a compact, copy-friendly panel.
 */
export default function SeoPanel({ seo }) {
  if (!seo) return null;
  const { title, description, keywords = [] } = seo;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
        SEO Metadata
      </h3>

      <dl className="space-y-3 text-sm">
        <div>
          <dt className="font-medium text-slate-500">Title</dt>
          <dd className="text-slate-900">{title || "—"}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Meta description</dt>
          <dd className="text-slate-900">{description || "—"}</dd>
        </div>
        <div>
          <dt className="mb-1 font-medium text-slate-500">Keywords</dt>
          <dd className="flex flex-wrap gap-2">
            {keywords.length ? (
              keywords.map((k, i) => (
                <span
                  key={i}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                >
                  {k}
                </span>
              ))
            ) : (
              <span className="text-slate-400">—</span>
            )}
          </dd>
        </div>
      </dl>

      {/* Google-style SERP preview */}
      <div className="mt-5 rounded-lg border border-slate-100 bg-slate-50 p-3">
        <p className="truncate text-xs text-emerald-700">
          https://{(title || "your-site").toLowerCase().replace(/\s+/g, "")}.com
        </p>
        <p className="truncate text-base text-blue-800">{title || "Page title"}</p>
        <p className="line-clamp-2 text-sm text-slate-600">
          {description || "Your meta description preview will appear here."}
        </p>
      </div>
    </div>
  );
}
