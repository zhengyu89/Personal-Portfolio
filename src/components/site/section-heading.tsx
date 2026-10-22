import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

interface SectionHeadingProps {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    align?: "left" | "center";
    className?: string;
}
export const SectionHeading = ({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) => (
    <div className={cx("section-heading", align === "center" && "mx-auto text-center", className)}>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
    </div>
);
