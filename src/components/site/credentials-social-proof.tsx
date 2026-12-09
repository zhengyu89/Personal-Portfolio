import { Marquee } from "@/components/magicui/marquee";
import { type Credential, credentialUrl, credentials } from "@/content/credentials";
import { site } from "@/content/site";
import { assetUrl } from "@/utils/asset-url";
import { cx } from "@/utils/cx";

const CredentialBadge = ({ credential }: { credential: Credential }) => (
    <a
        href={credentialUrl(credential)}
        target="_blank"
        rel="noreferrer"
        title={`${credential.name} — ${credential.issuer}, ${credential.date}`}
        aria-label={`${credential.name} on Credly`}
        className="group flex w-28 flex-col items-center gap-3 rounded-xl p-2 outline-focus-ring focus-visible:outline-2 md:w-32"
    >
        {credential.image ? (
            <img src={assetUrl(credential.image)} alt="" className="size-20 object-contain transition duration-100 ease-linear group-hover:scale-105 md:size-24" />
        ) : (
            // Placeholder until a badge image is added in content/credentials.ts.
            <span
                className={cx(
                    "flex size-20 items-center justify-center rounded-full border-2 border-dashed bg-primary p-2 text-center font-mono text-xs font-bold transition duration-100 ease-linear group-hover:scale-105 md:size-24",
                    credential.type === "Professional certification" ? "border-brand-500 text-brand-secondary" : "border-primary text-quaternary",
                )}
            >
                {credential.short}
            </span>
        )}
        <span className="line-clamp-2 text-center text-xs font-medium text-tertiary group-hover:text-secondary">{credential.name}</span>
    </a>
);

/**
 * Social proof section, "full width masked" layout: a full-bleed row of Credly badges with faded edges.
 * Stand-in for the Untitled UI PRO social-proof component, built with Untitled UI tokens and Magic UI Marquee.
 */
export const CredentialsSocialProof = ({ title = "Credentials verified on Credly" }: { title?: string }) => (
    <section aria-label="Credentials" className="bg-primary py-12 md:py-16">
        <div className="mx-auto max-w-container px-4 md:px-8">
            <p className="text-center text-md font-medium text-tertiary">
                {title} ·{" "}
                <a href={site.links.credly} target="_blank" rel="noreferrer" className="font-semibold text-brand-secondary hover:underline">
                    View profile
                </a>
            </p>
        </div>
        <div className="mt-8 mask-x-from-85% mask-x-to-100% md:mask-x-from-75%">
            <Marquee pauseOnHover repeat={3} className="[--duration:50s] [--gap:1.5rem]">
                {credentials.map((credential) => (
                    <CredentialBadge key={credential.name} credential={credential} />
                ))}
            </Marquee>
        </div>
    </section>
);
