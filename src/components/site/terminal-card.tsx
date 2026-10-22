import { site } from "@/content/site";
import { cx } from "@/utils/cx";

const rows = [
    { key: "Name", value: site.name },
    { key: "Role", value: "AI Infrastructure Automation Intern @ YTL AI Cloud" },
    { key: "Focus", value: "Kubernetes · LLM serving · Reliability" },
    { key: "Certs", value: "CKA · AWS ML Engineer – Associate" },
    { key: "Location", value: site.location },
    { key: "Status", value: "Open to remote · relocate → SG", accent: true },
];

/** Decorative `kubectl describe`-style profile card for the hero. */
export const TerminalCard = ({ className }: { className?: string }) => (
    <figure className={cx("overflow-hidden rounded-2xl bg-[#0b0f0a] shadow-2xl ring-1 ring-black/10", className)}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-3 rounded-full bg-white/15" />
            <span className="size-3 rounded-full bg-white/15" />
            <span className="size-3 rounded-full bg-brand-500" />
            <figcaption className="ml-2 font-mono text-xs text-white/50">ivan@portfolio: ~</figcaption>
        </div>
        <div className="p-5 font-mono text-sm leading-7 md:p-6">
            <p className="text-white/90">
                <span className="text-brand-500">$</span> kubectl describe engineer ivan
            </p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4">
                {rows.map((row) => (
                    <div key={row.key} className="contents">
                        <dt className="text-white/45">{row.key}:</dt>
                        <dd className={row.accent ? "text-brand-400" : "text-white/85"}>{row.value}</dd>
                    </div>
                ))}
            </dl>
            <p className="mt-2 text-white/90">
                <span className="text-brand-500">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand-500" aria-hidden="true" />
            </p>
        </div>
    </figure>
);
