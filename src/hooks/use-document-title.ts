import { useEffect } from "react";
import { site } from "@/content/site";

/** "Full profile · Ivan Tan Zheng Yu", or the name and headline for the home page. Also used by `src/seo.ts`. */
export const pageTitle = (title?: string) => (title ? `${title} · ${site.name}` : `${site.name} — ${site.headline}`);

export function useDocumentTitle(title?: string) {
    useEffect(() => {
        document.title = pageTitle(title);
    }, [title]);
}
