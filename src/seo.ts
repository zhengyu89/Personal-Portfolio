import { credentialUrl, professionalCertifications } from "@/content/credentials";
import { experience } from "@/content/profile";
import { site } from "@/content/site";
import { pageTitle } from "@/hooks/use-document-title";

/**
 * Search-engine metadata for each pre-rendered page: title, description, canonical URL, social cards and
 * schema.org structured data. scripts/prerender.js writes it into the static HTML at build time.
 */
export type SeoPage = {
    /** Route path. */
    path: string;
    /** Output file in dist/. */
    file: string;
    title: string;
    description: string;
    /** Left out of search results and the sitemap. */
    noindex?: boolean;
};

const homeDescription =
    "Ivan Tan Zheng Yu is a Software Engineering undergraduate at UTM with experience in AI agents, RAG, and backend systems, now focusing on Kubernetes and AI infrastructure. Open to remote roles or relocating to Singapore.";

export const pages: SeoPage[] = [
    { path: "/", file: "index.html", title: pageTitle(), description: homeDescription },
    {
        path: "/profile",
        file: "profile/index.html",
        title: pageTitle("Full profile"),
        description:
            "Full profile of Ivan Tan Zheng Yu: experience at YTL AI Cloud and Inistate, research at UTM, Kubernetes and AI infrastructure skills, CKA and AWS certifications, awards and projects.",
    },
    // GitHub Pages serves 404.html for any unknown path.
    { path: "/404", file: "404.html", title: pageTitle("Page not found"), description: homeDescription, noindex: true },
];

/** Canonical URL of a page; folders end in "/" because GitHub Pages redirects /profile to /profile/. */
const pageUrl = (path: string) => new URL(path === "/" ? "" : `${path.replace(/^\//, "")}/`, site.url).href;

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function structuredData(page: SeoPage) {
    const person = `${site.url}#person`;
    const website = `${site.url}#website`;
    const current = experience[0];
    return {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "WebSite", "@id": website, url: site.url, name: site.name, inLanguage: "en" },
            {
                "@type": "ProfilePage",
                "@id": `${pageUrl(page.path)}#page`,
                url: pageUrl(page.path),
                name: page.title,
                description: page.description,
                isPartOf: { "@id": website },
                mainEntity: { "@id": person },
            },
            {
                "@type": "Person",
                "@id": person,
                name: site.name,
                alternateName: site.alternateNames,
                url: site.url,
                description: homeDescription,
                jobTitle: current.role,
                worksFor: { "@type": "Organization", name: current.org },
                affiliation: { "@type": "CollegeOrUniversity", name: "Universiti Teknologi Malaysia" },
                address: { "@type": "PostalAddress", addressRegion: "Johor", addressCountry: "MY" },
                knowsAbout: ["Kubernetes", "AI infrastructure", "LLM serving", "AI agents", "Retrieval-augmented generation", "GitOps", "Linux"],
                hasCredential: professionalCertifications.map((cert) => ({
                    "@type": "EducationalOccupationalCredential",
                    name: cert.name,
                    credentialCategory: "certification",
                    recognizedBy: { "@type": "Organization", name: cert.issuer },
                    url: credentialUrl(cert),
                })),
                sameAs: [site.links.github, site.links.linkedin, site.links.credly],
            },
        ],
    };
}

/** The <head> tags for one page. */
export function headTags(page: SeoPage) {
    const url = pageUrl(page.path);
    const tags = [
        `<title>${escapeHtml(page.title)}</title>`,
        `<meta name="description" content="${escapeHtml(page.description)}" />`,
        `<meta name="author" content="${escapeHtml(site.name)}" />`,
    ];
    if (page.noindex) {
        tags.push(`<meta name="robots" content="noindex" />`);
    } else {
        tags.push(
            `<link rel="canonical" href="${url}" />`,
            `<meta property="og:type" content="profile" />`,
            `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
            `<meta property="og:url" content="${url}" />`,
            `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
            `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
            `<meta name="twitter:card" content="summary" />`,
            `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
            `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
            `<script type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`,
        );
    }
    if (site.googleSiteVerification) tags.push(`<meta name="google-site-verification" content="${escapeHtml(site.googleSiteVerification)}" />`);
    return tags.join("\n    ");
}

/** sitemap.xml listing every indexable page. */
export function sitemap(lastmod: string) {
    const urls = pages
        .filter((page) => !page.noindex)
        .map((page) => `  <url><loc>${pageUrl(page.path)}</loc><lastmod>${lastmod}</lastmod></url>`)
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
