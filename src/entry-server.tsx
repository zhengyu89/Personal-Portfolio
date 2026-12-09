import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router";
import { App } from "@/app";

export { headTags, pages, sitemap } from "@/seo";

/** Renders one route to HTML at build time, waiting for lazy routes. Used only by scripts/prerender.js. */
export async function render(path: string) {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const { prelude } = await prerender(
        <StrictMode>
            <StaticRouter basename={base || "/"} location={base + path}>
                <App />
            </StaticRouter>
        </StrictMode>,
    );
    return new Response(prelude).text();
}
