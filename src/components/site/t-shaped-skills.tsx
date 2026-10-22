import { Fragment, useState } from "react";
import { type Evidence, branches, breadth, core } from "@/content/skills";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cx } from "@/utils/cx";

const PHONE_QUERY = "(max-width: 760px)";

const evidenceLabel: Record<Evidence, string> = {
    Workplace: "workplace",
    Projects: "projects",
    Research: "research",
    "Hands-on labs": "hands-on labs",
    "In development": "in development",
};

const index = (i: number) => String(i + 1).padStart(2, "0");

/** Renders `**bold**` segments in content strings. */
const Emphasis = ({ text }: { text: string }) => (
    <>
        {text.split("**").map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
);

/**
 * The T: a bar of breadth tiles over a stem with one core skill and branches off either side.
 * On phones the tiles shrink to tappable labels and show their details in a panel above the bar.
 */
export const TShapedSkills = () => {
    const isPhone = useMediaQuery(PHONE_QUERY);
    const [selected, setSelected] = useState(0);
    const active = breadth[selected];
    const branchRows = Math.ceil(branches.length / 2);

    return (
        <div className="tee">
            <div className="tee-axis">
                <b>breadth</b>
                <span className="tee-axis-text">horizontal expertise</span>
                <span className="tee-rule" />
                {isPhone ? <span className="tee-tapnote">tap a tile</span> : <span aria-hidden="true">←→</span>}
            </div>

            {isPhone && (
                <div className="tee-detail" id="tee-detail" aria-live="polite">
                    <span className="tee-ix">{index(selected)}</span>
                    <h3>{active.title}</h3>
                    <ul>
                        {active.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="tee-cross">
                {breadth.map((skill, i) =>
                    isPhone ? (
                        <button
                            key={skill.title}
                            type="button"
                            className={cx("tee-tile", i === selected && "is-on")}
                            aria-pressed={i === selected}
                            aria-controls="tee-detail"
                            onClick={() => setSelected(i)}
                        >
                            <span className="tee-ix">{index(i)}</span>
                            <span className="tee-tile-title">{skill.short}</span>
                        </button>
                    ) : (
                        <div key={skill.title} className="tee-tile">
                            <span className="tee-ix">{index(i)}</span>
                            <h3>{skill.title}</h3>
                            <ul>
                                {skill.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ),
                )}
            </div>
            <div className="tee-bar" aria-hidden="true" />

            <div className="tee-stem">
                <div className="tee-trunk" style={{ gridRow: `1 / ${branchRows + 3}` }} aria-hidden="true" />

                <div className="tee-core">
                    <span className="tee-core-label">{core.label}</span>
                    <h3>{core.title}</h3>
                    <p>{core.summary}</p>
                    <div className="tee-pills">
                        {core.pills.map((pill) => (
                            <span key={pill} className={cx("tee-pill", pill.startsWith("★") && "is-star")}>
                                {pill}
                            </span>
                        ))}
                    </div>
                </div>

                {branches.map((branch, i) => (
                    <div key={branch.title} className={cx("tee-branch", i % 2 === 0 ? "is-left" : "is-right")} style={{ gridRow: 2 + Math.floor(i / 2) }}>
                        <span className="tee-ix">
                            branch · {index(i)} <span className="tee-evidence">· {evidenceLabel[branch.evidence]}</span>
                        </span>
                        <h4>
                            {branch.title}
                            {branch.pills.map((pill) => (
                                <span key={pill} className="tee-pill">
                                    {pill}
                                </span>
                            ))}
                        </h4>
                        <p>
                            <Emphasis text={branch.detail} />
                        </p>
                    </div>
                ))}

                <div className="tee-depth" style={{ gridRow: branchRows + 2 }}>
                    <b>depth ↓</b> still growing
                </div>
            </div>
        </div>
    );
};
