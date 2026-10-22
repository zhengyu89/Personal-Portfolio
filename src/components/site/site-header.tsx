import { useState } from "react";
import { ArrowUpRight, Menu01, XClose } from "@untitledui/icons";
import { NavLink } from "react-router";
import { Button } from "@/components/base/buttons/button";
import { GitHub } from "@/components/foundations/social-icons";
import { Logo } from "@/components/site/logo";
import { site } from "@/content/site";
import { cx } from "@/utils/cx";

const navItems = [
    { label: "Overview", to: "/", end: true },
    { label: "Profile", to: "/profile" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/#contact" },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cx(
        "rounded-md px-3 py-2 text-sm font-medium transition duration-100 ease-linear outline-focus-ring focus-visible:outline-2",
        isActive ? "bg-secondary text-primary" : "text-tertiary hover:text-secondary",
    );

export const SiteHeader = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="portfolio-header sticky top-0 z-50 border-b border-secondary bg-primary/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-4 md:h-20 md:px-8">
                <div className="flex items-center gap-12">
                    <Logo />
                    <nav aria-label="Main" className="hidden md:block">
                        <ul className="flex items-center gap-0.5">
                            {navItems.map((item) => (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        end={item.end}
                                        className={item.to.includes("#") ? () => navLinkClass({ isActive: false }) : navLinkClass}
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <a
                        href={site.links.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="rounded-md p-2 text-fg-quaternary transition duration-100 ease-linear outline-focus-ring hover:text-fg-quaternary_hover focus-visible:outline-2"
                    >
                        <GitHub size={20} />
                    </a>
                    <Button size="md" iconTrailing={ArrowUpRight} href="/#contact">
                        Let’s talk
                    </Button>
                </div>

                <button
                    type="button"
                    className="rounded-md p-2 text-fg-secondary outline-focus-ring focus-visible:outline-2 md:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsOpen((open) => !open)}
                >
                    {isOpen ? <XClose className="size-6" /> : <Menu01 className="size-6" />}
                </button>
            </div>

            {isOpen && (
                <nav id="mobile-menu" aria-label="Main" className="border-t border-secondary bg-primary px-4 pt-2 pb-6 md:hidden">
                    <ul className="flex flex-col gap-1">
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    onClick={() => setIsOpen(false)}
                                    className={(state) => cx(navLinkClass(state), "block py-3")}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex gap-3">
                        <Button
                            size="lg"
                            color="secondary"
                            iconLeading={<GitHub data-icon size={20} />}
                            href={site.links.github}
                            target="_blank"
                            className="flex-1"
                        >
                            GitHub
                        </Button>
                        <Button size="lg" iconTrailing={ArrowUpRight} href={`mailto:${site.email}`} className="flex-1">
                            Email
                        </Button>
                    </div>
                </nav>
            )}
        </header>
    );
};
