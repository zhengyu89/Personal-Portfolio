import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "@untitledui/icons";
import { Link } from "react-router";
import { profileSections } from "@/content/profile-sections";
import { cx } from "@/utils/cx";

/** Tracks which profile section is currently in view. */
function useActiveSection() {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            // A thin band below the sticky header decides the active section.
            { rootMargin: "-120px 0px -60% 0px" },
        );
        profileSections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });
        return () => observer.disconnect();
    }, []);

    return active;
}

export const ProfileHeader = () => {
    const active = useActiveSection();
    const navRef = useRef<HTMLElement>(null);

    // Keep the active item visible in the horizontally scrolling nav on small screens.
    useEffect(() => {
        const nav = navRef.current;
        const item = nav?.querySelector<HTMLElement>("[aria-current]");
        if (!nav || !item) return;
        nav.scrollTo({
            left: item.offsetLeft - nav.clientWidth / 2 + item.clientWidth / 2,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    }, [active]);

    return (
        <header className="sticky top-0 z-50 border-b border-secondary bg-primary/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-container items-center gap-2 px-4 md:px-8">
                <Link
                    to="/"
                    className="flex shrink-0 items-center gap-1.5 rounded-md py-2 pr-3 font-mono text-sm font-semibold text-secondary transition duration-100 ease-linear outline-focus-ring hover:text-brand-secondary focus-visible:outline-2"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />T view
                </Link>

                <span className="h-6 w-px shrink-0 bg-(--color-border-secondary)" aria-hidden="true" />

                <nav ref={navRef} aria-label="Profile sections" className="relative -my-2 min-w-0 flex-1 overflow-x-auto scrollbar-hide">
                    <ul className="flex items-center gap-1 py-2 lg:justify-between">
                        {profileSections.map((section, index) => {
                            const isActive = active === section.id;
                            return (
                                <li key={section.id} className="shrink-0">
                                    <a
                                        href={`#${section.id}`}
                                        aria-current={isActive ? "location" : undefined}
                                        className={cx(
                                            "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap transition duration-100 ease-linear outline-focus-ring focus-visible:outline-2",
                                            isActive ? "bg-brand-primary text-brand-secondary" : "text-tertiary hover:bg-primary_hover hover:text-secondary",
                                        )}
                                    >
                                        <span className={cx("font-mono text-xs", isActive ? "text-brand-secondary" : "text-quaternary")}>
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        {section.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </header>
    );
};
