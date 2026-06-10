import JSZip from "jszip";
import {
  reactComponent,
  nextPage,
  reactReadme,
  nextReadme,
} from "./templates.js";

function slugify(name) {
  return (
    (name || "landing-page")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "landing-page"
  );
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * Build a zip containing both React and Next.js exports plus the raw content,
 * and trigger a browser download.
 *
 * @param {object} content - generated site content
 * @param {"both"|"react"|"next"} target
 */
export async function exportSite(content, target = "both") {
  const zip = new JSZip();
  const slug = slugify(content.businessName);

  if (target === "react" || target === "both") {
    const react = zip.folder("react");
    react.file("LandingPage.jsx", reactComponent(content));
    react.file("README.md", reactReadme(content));
  }

  if (target === "next" || target === "both") {
    const next = zip.folder("nextjs");
    next.file("page.jsx", nextPage(content));
    next.file("README.md", nextReadme(content));
  }

  zip.file("content.json", JSON.stringify(content, null, 2));

  const blob = await zip.generateAsync({ type: "blob" });
  triggerDownload(blob, `${slug}-export.zip`);
}
