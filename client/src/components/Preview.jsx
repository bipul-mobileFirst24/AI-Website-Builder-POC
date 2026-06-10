import Icon from "./Icon.jsx";

/**
 * Renders a live preview of the generated landing page (hero, features, FAQs).
 * This mirrors the markup produced by the code exporter.
 */
export default function Preview({ content }) {
  const { businessName, tagline, hero, features = [], faqs = [] } = content;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Fake browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <span className="ml-3 truncate text-xs text-slate-500">
          {(businessName || "your-site").toLowerCase().replace(/\s+/g, "")}.com
        </span>
      </div>

      <div className="max-h-[70vh] overflow-y-auto">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-4">
          <span className="text-lg font-bold text-slate-900">
            {businessName || "Brand"}
          </span>
          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white">
            {hero?.ctaText || "Get Started"}
          </button>
        </nav>

        {/* Hero */}
        <header className="bg-gradient-to-b from-indigo-50 to-white px-6 py-16 text-center">
          {tagline ? (
            <p className="mb-3 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              {tagline}
            </p>
          ) : null}
          <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {hero?.headline || "Your compelling headline"}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            {hero?.subheadline || "A short, persuasive subheadline goes here."}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow hover:bg-indigo-700">
              {hero?.ctaText || "Get Started"}
            </button>
            <button className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700">
              Learn More
            </button>
          </div>
        </header>

        {/* Features */}
        {features.length > 0 && (
          <section className="px-6 py-16">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">
              Why choose us
            </h2>
            <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 p-6 transition hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                    <Icon name={f.icon} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="text-slate-600">{f.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {faqs.length > 0 && (
          <section className="bg-slate-50 px-6 py-16">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">
              Frequently asked questions
            </h2>
            <div className="mx-auto max-w-2xl space-y-4">
              {faqs.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-lg border border-slate-200 bg-white p-4"
                >
                  <summary className="cursor-pointer list-none font-medium text-slate-900">
                    {f.question}
                  </summary>
                  <p className="mt-2 text-slate-600">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="bg-slate-900 px-6 py-10 text-center text-slate-400">
          <p className="text-lg font-semibold text-white">
            {businessName || "Brand"}
          </p>
          <p className="mt-2 text-sm">
            © {new Date().getFullYear()} {businessName || "Brand"}. All rights
            reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
