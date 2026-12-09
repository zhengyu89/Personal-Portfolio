import { type PropsWithChildren, useEffect } from "react";
import { RouterProvider as AriaRouterProvider } from "react-aria-components";
import { useHref, useLocation, useNavigate } from "react-router";

/**
 * Connects React Aria links (Untitled UI `Button href`, etc.) and plain same-origin `<a>` tags (e.g. in-page
 * `#section` links) to React Router, and handles scroll position on navigation.
 */
export const RouterProvider = ({ children }: PropsWithChildren) => {
    const navigate = useNavigate();

    useInternalLinkInterception(navigate);
    useScrollOnNavigate();

    return (
        <AriaRouterProvider navigate={navigate} useHref={useHref}>
            {children}
        </AriaRouterProvider>
    );
};

function useInternalLinkInterception(navigate: ReturnType<typeof useNavigate>) {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const anchor = (event.target as Element | null)?.closest("a");
            if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

            const url = new URL(anchor.href, window.location.href);
            if (url.origin !== window.location.origin) return;

            // Hrefs include the base path (e.g. "/Personal-Portfolio/" on GitHub Pages); React Router adds it back.
            const base = import.meta.env.BASE_URL.replace(/\/$/, "");
            if (url.pathname !== base && !url.pathname.startsWith(`${base}/`)) return;

            event.preventDefault();
            navigate((url.pathname.slice(base.length) || "/") + url.search + url.hash);
        };

        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, [navigate]);
}

function useScrollOnNavigate() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: "instant" });
            return;
        }
        // The target may not exist yet (lazy-loaded route), so retry each frame for up to ~2 seconds.
        const id = decodeURIComponent(hash.slice(1));
        const deadline = performance.now() + 2000;
        let frame = 0;
        const tryScroll = () => {
            const target = document.getElementById(id);
            if (target) {
                target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
                if (id === "main-content") target.focus({ preventScroll: true });
            } else if (performance.now() < deadline) frame = requestAnimationFrame(tryScroll);
        };
        frame = requestAnimationFrame(tryScroll);
        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);
}
