import { Link } from "react-router";
import { site } from "@/content/site";
import { cx } from "@/utils/cx";

export const Logo = ({ className }: { className?: string }) => (
    <Link to="/" className={cx("portfolio-logo", className)} aria-label={`${site.name} — home`}>
        <span className="logo-symbol" aria-hidden="true">
            i<span>.</span>
        </span>
        <span>
            ivan tan<span className="text-brand-secondary">.</span>
        </span>
        <span className="logo-divider" />
        <span className="logo-caption">ENGINEER & BUILDER</span>
    </Link>
);
