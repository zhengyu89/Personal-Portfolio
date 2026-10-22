import { BookOpen01, Briefcase01, GraduationHat02 } from "@untitledui/icons";
import { Badge, BadgeWithDot } from "@/components/base/badges/badges";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import type { Experience } from "@/content/profile";
import { cx } from "@/utils/cx";

const kindIcon = { work: Briefcase01, research: BookOpen01, education: GraduationHat02 };

interface ExperienceTimelineProps {
    items: Experience[];
    /** Compact mode shows the summary only, without highlights and tags. */
    compact?: boolean;
}

export const ExperienceTimeline = ({ items, compact = false }: ExperienceTimelineProps) => (
    <ol className="relative flex flex-col">
        {items.map((item, index) => (
            <li key={`${item.org}-${item.role}`} className="relative flex gap-4 pb-10 last:pb-0 md:gap-6">
                {/* Connector line */}
                {index < items.length - 1 && <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-(--color-border-secondary)" />}

                {item.current ? (
                    <FeaturedIcon icon={kindIcon[item.kind]} color="brand" theme="light" size="lg" className="shrink-0" />
                ) : (
                    <FeaturedIcon icon={kindIcon[item.kind]} color="gray" theme="modern" size="lg" className="shrink-0" />
                )}

                <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
                    <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-4">
                        <div className="min-w-0">
                            <h3 className="text-lg font-semibold text-primary">{item.role}</h3>
                            <p className="text-md font-medium text-secondary">{item.org}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                            {item.current && (
                                <BadgeWithDot type="pill-color" color="brand" size="sm">
                                    Current
                                </BadgeWithDot>
                            )}
                            <span className="font-mono text-sm text-tertiary">{item.period}</span>
                        </div>
                    </div>

                    <p className="text-md text-tertiary">{item.summary}</p>

                    {!compact && item.highlights.length > 0 && (
                        <ul className="mt-1 flex flex-col gap-2">
                            {item.highlights.map((highlight) => (
                                <li key={highlight} className="flex gap-3 text-md text-tertiary">
                                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    )}

                    {!compact && item.tags.length > 0 && (
                        <div className={cx("mt-2 flex flex-wrap gap-1.5")}>
                            {item.tags.map((tag) => (
                                <Badge key={tag} type="modern" size="sm">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>
            </li>
        ))}
    </ol>
);
