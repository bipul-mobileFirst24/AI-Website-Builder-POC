// Code templates for one-click export. Each exporter embeds the generated
// content as a JS object and renders it with static, dependency-free markup
// (Tailwind utility classes only), so the output runs immediately.

const ICON_COMPONENT = `const ICONS = {
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M3 3v18h18M7 14l3-3 3 3 4-5",
  sparkles: "M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5L13 3z",
  rocket: "M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21l8.84-8.61a5.5 5.5 0 0 0 0-7.78z",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z",
  cog: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
};

function Icon({ name }) {
  const d = ICONS[name] || ICONS.star;
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d.split("M").filter(Boolean).map((s, i) => (<path key={i} d={"M" + s} />))}
    </svg>
  );
}`;

const PAGE_BODY = `      <nav className="flex items-center justify-between px-6 py-4">
        <span className="text-lg font-bold text-slate-900">{content.businessName}</span>
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white">{content.hero.ctaText}</button>
      </nav>

      <header className="bg-gradient-to-b from-indigo-50 to-white px-6 py-16 text-center">
        {content.tagline && (
          <p className="mb-3 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">{content.tagline}</p>
        )}
        <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{content.hero.headline}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">{content.hero.subheadline}</p>
        <div className="mt-8 flex justify-center gap-3">
          <button className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow hover:bg-indigo-700">{content.hero.ctaText}</button>
          <button className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700">Learn More</button>
        </div>
      </header>

      <section className="px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">Why choose us</h2>
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {content.features.map((f, i) => (
            <div key={i} className="rounded-xl border border-slate-200 p-6 transition hover:shadow-md">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600"><Icon name={f.icon} /></div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mx-auto max-w-2xl space-y-4">
          {content.faqs.map((f, i) => (
            <details key={i} className="group rounded-lg border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer list-none font-medium text-slate-900">{f.question}</summary>
              <p className="mt-2 text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 px-6 py-10 text-center text-slate-400">
        <p className="text-lg font-semibold text-white">{content.businessName}</p>
        <p className="mt-2 text-sm">© {new Date().getFullYear()} {content.businessName}. All rights reserved.</p>
      </footer>`;

function contentLiteral(content) {
  return `const content = ${JSON.stringify(content, null, 2)};`;
}

/** React (Vite) standalone component. */
export function reactComponent(content) {
  return `${contentLiteral(content)}

${ICON_COMPONENT}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
${PAGE_BODY}
    </div>
  );
}
`;
}

/** Next.js App Router page with metadata export. */
export function nextPage(content) {
  return `${contentLiteral(content)}

export const metadata = {
  title: ${JSON.stringify(content.seo?.title || content.businessName || "Home")},
  description: ${JSON.stringify(content.seo?.description || "")},
  keywords: ${JSON.stringify(content.seo?.keywords || [])},
};

${ICON_COMPONENT}

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
${PAGE_BODY}
    </main>
  );
}
`;
}

export function reactReadme(content) {
  return `# ${content.businessName || "Landing Page"} — React export

Generated by the AI Website Builder.

## Use it

1. Create a Vite + React + Tailwind app (or use your own):
   \`\`\`bash
   npm create vite@latest my-site -- --template react
   cd my-site && npm install
   npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p
   \`\`\`
2. Enable Tailwind by adding the directives to \`src/index.css\`:
   \`\`\`css
   @tailwind base; @tailwind components; @tailwind utilities;
   \`\`\`
   and set \`content: ["./index.html", "./src/**/*.{js,jsx}"]\` in \`tailwind.config.js\`.
3. Copy \`LandingPage.jsx\` into \`src/\` and render it from \`App.jsx\`:
   \`\`\`jsx
   import LandingPage from "./LandingPage.jsx";
   export default function App() { return <LandingPage />; }
   \`\`\`
4. \`npm run dev\`
`;
}

export function nextReadme(content) {
  return `# ${content.businessName || "Landing Page"} — Next.js export

Generated by the AI Website Builder.

## Use it

1. Create a Next.js app with Tailwind:
   \`\`\`bash
   npx create-next-app@latest my-site --tailwind --app --js
   \`\`\`
2. Replace \`app/page.jsx\` (or \`app/page.tsx\`) with the included \`page.jsx\`.
3. \`npm run dev\`

The SEO metadata is exported via Next's \`metadata\` API at the top of \`page.jsx\`.
`;
}
