import type { Article } from "@/components/marketing/blog/base-components/blog-cards";
import { site } from "@/content/site";

export type Post = {
    slug: string;
    title: string;
    summary: string;
    date: string;
    category: string;
    cover: string;
    tags: string[];
    readingTime: string;
    body: string;
};

const DEFAULT_COVER = "/blog/inference-cover.svg";
const WORDS_PER_MINUTE = 220;

const files = import.meta.glob<string>("/src/content/blog/*.md", { query: "?raw", import: "default", eager: true });

/** Parses the small frontmatter subset used by posts: `key: value` and `key: [a, b]`. */
function parseFrontmatter(raw: string) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) return { data: {} as Record<string, string | string[]>, body: raw };

    const data: Record<string, string | string[]> = {};
    for (const line of match[1].split(/\r?\n/)) {
        const separator = line.indexOf(":");
        if (separator === -1) continue;
        const key = line.slice(0, separator).trim();
        const value = line.slice(separator + 1).trim();
        data[key] =
            value.startsWith("[") && value.endsWith("]")
                ? value
                      .slice(1, -1)
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                : value.replace(/^["']|["']$/g, "");
    }
    return { data, body: match[2] };
}

const asString = (value: string | string[] | undefined) => (Array.isArray(value) ? value.join(", ") : (value ?? ""));

export const posts: Post[] = Object.entries(files)
    .map(([path, raw]) => {
        const { data, body } = parseFrontmatter(raw);
        const words = body.split(/\s+/).filter(Boolean).length;
        return {
            slug: path.split("/").pop()!.replace(/\.md$/, ""),
            title: asString(data.title),
            summary: asString(data.summary),
            date: asString(data.date),
            category: asString(data.category) || "Notes",
            cover: asString(data.cover) || DEFAULT_COVER,
            tags: Array.isArray(data.tags) ? data.tags : [],
            readingTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`,
            body,
        };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Adapts a post to the Untitled UI blog card shape. */
export const toArticle = (post: Post): Article => ({
    id: post.slug,
    href: `/blog/${post.slug}`,
    thumbnailUrl: post.cover,
    title: post.title,
    summary: post.summary,
    category: { name: post.category, href: `/blog/${post.slug}` },
    author: { name: site.name, href: "/profile", avatarUrl: site.avatarUrl },
    publishedAt: formatDate(post.date),
    readingTime: post.readingTime,
    tags: post.tags.map((name) => ({ name, color: "brand", href: `/blog/${post.slug}` })),
});
