/** Extracts the video ID from common YouTube URL formats (watch, youtu.be, shorts, embed, live). */
export function getYouTubeId(url: string): string | null {
    if (!url) return null;
    try {
        const parsed = new URL(url);
        const host = parsed.hostname.replace(/^www\.|^m\./, "");
        if (host === "youtu.be") return parsed.pathname.slice(1) || null;
        if (host === "youtube.com" || host === "youtube-nocookie.com") {
            const fromQuery = parsed.searchParams.get("v");
            if (fromQuery) return fromQuery;
            const [, kind, id] = parsed.pathname.split("/");
            if (["embed", "shorts", "live"].includes(kind) && id) return id;
        }
    } catch {
        return null;
    }
    return null;
}
