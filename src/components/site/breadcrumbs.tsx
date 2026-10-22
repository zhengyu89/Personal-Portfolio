import { ChevronRight, HomeLine } from "@untitledui/icons";
import { Link } from "react-router";

export type BreadcrumbItem = { label: string; href?: string };

/**
 * Untitled UI-style "text" breadcrumbs (home icon + chevron separators).
 * Stand-in for the Untitled UI PRO breadcrumbs component; keep the same props if you swap it in.
 */
export const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => (
    <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5">
            <li className="flex">
                <Link
                    to="/"
                    aria-label="Home"
                    className="flex rounded-md p-1 text-fg-quaternary transition duration-100 ease-linear outline-focus-ring hover:text-fg-quaternary_hover focus-visible:outline-2"
                >
                    <HomeLine className="size-5" />
                </Link>
            </li>
            {items.map((item, index) => {
                const isCurrent = index === items.length - 1;
                return (
                    <li key={item.label} className="flex min-w-0 items-center gap-1.5">
                        <ChevronRight className="size-4 shrink-0 text-fg-quaternary" aria-hidden="true" />
                        {item.href && !isCurrent ? (
                            <Link
                                to={item.href}
                                className="rounded-md px-1 text-sm font-semibold text-quaternary transition duration-100 ease-linear outline-focus-ring hover:text-tertiary_hover focus-visible:outline-2"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span aria-current="page" className="truncate px-1 text-sm font-semibold text-brand-secondary">
                                {item.label}
                            </span>
                        )}
                    </li>
                );
            })}
        </ol>
    </nav>
);
