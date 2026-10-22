import { Mail01 } from "@untitledui/icons";
import { Link } from "react-router";
import { GitHub, LinkedIn } from "@/components/foundations/social-icons";
import { Logo } from "@/components/site/logo";
import { site } from "@/content/site";

const socials = [
    { label: "GitHub", href: site.links.github, icon: <GitHub size={20} /> },
    { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedIn size={20} /> },
    { label: "Email", href: `mailto:${site.email}`, icon: <Mail01 className="size-5" /> },
];

export const SiteFooter = () => (
    <footer className="site-footer border-t border-secondary py-10">
        <div className="mx-auto flex max-w-container flex-col gap-8 px-4 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-col gap-3">
                <Logo />
                <p className="text-sm text-tertiary">
                    {site.headline} · {site.availability}.
                </p>
            </div>

            <div className="flex flex-col gap-4 md:items-end">
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-tertiary">
                        <li>
                            <Link to="/" className="hover:text-secondary">
                                Overview
                            </Link>
                        </li>
                        <li>
                            <Link to="/profile" className="hover:text-secondary">
                                Full profile
                            </Link>
                        </li>
                        <li>
                            <Link to="/blog" className="hover:text-secondary">
                                Blog
                            </Link>
                        </li>
                    </ul>
                </nav>
                <ul className="flex gap-4">
                    {socials.map((social) => (
                        <li key={social.label}>
                            <a
                                href={social.href}
                                target={social.href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                aria-label={social.label}
                                className="flex text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover"
                            >
                                {social.icon}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <p className="mx-auto mt-8 max-w-container px-4 text-sm text-quaternary md:px-8">© 2026 {site.name}. All rights reserved.</p>
    </footer>
);
