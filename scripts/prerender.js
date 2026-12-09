// Writes static HTML for each page into dist/ so crawlers that don't run JavaScript still see the content and
// metadata. Runs after `vite build` (client, into dist/) and `vite build --ssr` (renderer, into dist-ssr/).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, headTags, pages, sitemap } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) throw new Error("index.html is missing the <!--app-head--> or <!--app-html--> placeholder");

for (const page of pages) {
    const body = await render(page.path);
    const html = template.replace("<!--app-head-->", () => headTags(page)).replace("<!--app-html-->", () => body);
    const file = path.join(dist, page.file);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`prerendered ${page.path} -> dist/${page.file}`);
}

await writeFile(path.join(dist, "sitemap.xml"), sitemap(new Date().toISOString().slice(0, 10)));
await rm(ssrDir, { recursive: true, force: true });
