import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Award01, BookOpen01, CheckVerified02, Edit05, FileCheck02, Mail01 } from "@untitledui/icons";
import { BadgeWithDot, Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { GitHub, LinkedIn } from "@/components/foundations/social-icons";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { ContactSection } from "@/components/site/contact-section";
import { CredentialsSocialProof } from "@/components/site/credentials-social-proof";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { ProfileHeader } from "@/components/site/profile-header";
import { RetroBackdrop } from "@/components/site/retro-backdrop";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteFooter } from "@/components/site/site-footer";
import { TShapedSkills } from "@/components/site/t-shaped-skills";
import { type CredentialType, credentialUrl, credentials } from "@/content/credentials";
import { type ProfileSectionId, sectionEyebrow } from "@/content/profile-sections";
import { type ProjectStatus, about, awards, beyond, experience, hero, journey, now, projects } from "@/content/profile";
import { site } from "@/content/site";
import { skillsSummary } from "@/content/skills";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { posts, toArticle } from "@/lib/blog";
import { cx } from "@/utils/cx";

const ProfileSection = ({ id, tone = "primary", children }: { id: ProfileSectionId; tone?: "primary" | "secondary"; children: ReactNode }) => (
    <section id={id} className={cx("scroll-mt-16 py-16 md:py-24", tone === "secondary" ? "bg-secondary" : "bg-primary")}>
        <div className="mx-auto max-w-container px-4 md:px-8">{children}</div>
    </section>
);

const statusColor: Record<ProjectStatus, "brand" | "blue" | "purple" | "gray" | "orange"> = {
    "In development": "orange",
    "Research prototype": "purple",
    "Research in progress": "purple",
    "Ongoing internship work": "brand",
    "Completed internship work": "gray",
};

const credentialGroups: { type: CredentialType; title: string }[] = [
    { type: "Learning badge", title: "Cilium / Isovalent learning badges" },
    { type: "Partner badge", title: "Partner badge" },
    { type: "Course badge", title: "IBM / Coursera course badges" },
];

export const ProfilePage = () => {
    useDocumentTitle("Full profile");
    const professional = credentials.filter((c) => c.type === "Professional certification");

    return (
        <div className="profile-page min-h-dvh bg-primary">
            <ProfileHeader />

            <a className="skip-link" href="#main-content">
                Skip to content
            </a>
            <main id="main-content" tabIndex={-1}>
                {/* Hero */}
                <section className="profile-hero relative isolate overflow-hidden bg-primary pt-16 pb-20 md:pt-24 md:pb-24">
                    <RetroBackdrop />
                    <div className="mx-auto flex max-w-container flex-col items-center px-4 text-center md:px-8">
                        <BlurFade delay={0.05} inView>
                            <BadgeWithDot type="modern" color="success" size="md">
                                {site.availability}
                            </BadgeWithDot>
                        </BlurFade>
                        <BlurFade delay={0.15} inView>
                            <h1 className="mt-6 text-display-md font-semibold tracking-tight text-primary md:text-display-xl">{site.name}</h1>
                            <p className="mt-3 font-mono text-sm font-semibold text-brand-secondary md:text-md">{hero.eyebrow}</p>
                        </BlurFade>
                        <BlurFade delay={0.25} inView>
                            <p className="mx-auto mt-6 max-w-3xl text-lg text-tertiary md:text-xl">{hero.summary}</p>
                        </BlurFade>
                        <BlurFade delay={0.35} inView>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <Button size="lg" iconLeading={Mail01} href={`mailto:${site.email}`}>
                                    Email me
                                </Button>
                                <Button size="lg" color="secondary" iconLeading={<LinkedIn data-icon size={20} />} href={site.links.linkedin} target="_blank">
                                    LinkedIn
                                </Button>
                                <Button size="lg" color="secondary" iconLeading={<GitHub data-icon size={20} />} href={site.links.github} target="_blank">
                                    GitHub
                                </Button>
                            </div>
                        </BlurFade>
                    </div>
                </section>

                {/* 01 About */}
                <ProfileSection id="about">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
                        <div>
                            <SectionHeading eyebrow={sectionEyebrow("about")} title="The person behind the projects" />
                            <div className="mt-8 flex flex-col gap-5 text-lg text-tertiary">
                                {about.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </div>
                        <aside className="flex flex-col gap-6 lg:pt-14">
                            <div className="rounded-2xl border border-secondary bg-secondary p-6">
                                <h3 className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">What motivates me</h3>
                                <ul className="mt-4 flex flex-col gap-3">
                                    {about.motivations.map((item) => (
                                        <li key={item} className="flex gap-3 text-md text-secondary">
                                            <CheckVerified02 className="mt-0.5 size-5 shrink-0 text-fg-brand-primary" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-2xl border border-secondary p-6">
                                <h3 className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">How I work</h3>
                                <p className="mt-3 text-md text-secondary">{about.howIWork}</p>
                            </div>
                            <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-secondary p-6">
                                {about.facts.map((fact) => (
                                    <div key={fact.label}>
                                        <dt className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">{fact.label}</dt>
                                        <dd className="mt-1 text-md font-medium text-primary">{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </aside>
                    </div>

                    {/* Journey */}
                    <div className="mt-16 md:mt-20">
                        <h3 className="text-xl font-semibold text-primary">My journey: from software engineering to AI infrastructure</h3>
                        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {journey.map((step, index) => (
                                <li
                                    key={step.year}
                                    className={cx(
                                        "relative flex flex-col gap-2 rounded-2xl border p-5",
                                        index === journey.length - 1 ? "border-brand-500 bg-brand-primary" : "border-secondary bg-primary",
                                    )}
                                >
                                    <span className="font-mono text-xs font-semibold text-brand-secondary uppercase">{step.year}</span>
                                    <span className="text-md font-semibold text-primary">{step.title}</span>
                                    <span className="text-sm text-tertiary">{step.detail}</span>
                                </li>
                            ))}
                        </ol>
                        <blockquote className="mt-8 max-w-3xl border-l-4 border-brand-500 pl-5 text-lg font-medium text-secondary italic">
                            “{about.reflection}”
                        </blockquote>
                    </div>
                </ProfileSection>

                {/* 02 Now */}
                <ProfileSection id="now" tone="secondary">
                    <SectionHeading eyebrow={sectionEyebrow("now")} title="What I'm doing now" description="Updated October 2026." />
                    <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {now.map((item) => (
                            <li key={item.title} className="flex gap-4 rounded-2xl border border-secondary bg-primary p-6 shadow-xs">
                                <span className="relative mt-2 flex size-2.5 shrink-0" aria-hidden="true">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-60" />
                                    <span className="relative inline-flex size-2.5 rounded-full bg-brand-500" />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                                    <p className="mt-1 text-md text-tertiary">{item.detail}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-[#0b0f0a] p-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="font-mono text-xs font-semibold tracking-wide text-brand-400 uppercase">Looking for</p>
                            <p className="mt-1 text-lg font-semibold text-white">AI infrastructure, platform engineering, MLOps, DevOps, or SRE roles.</p>
                            <p className="mt-1 text-md text-white/60">
                                {site.graduation} · {site.availability}.
                            </p>
                        </div>
                        <Button size="lg" href="#contact" iconTrailing={ArrowRight} className="shrink-0">
                            Get in touch
                        </Button>
                    </div>
                </ProfileSection>

                {/* 03 Strengths */}
                <ProfileSection id="strengths">
                    <SectionHeading
                        eyebrow={sectionEyebrow("strengths")}
                        title="Broad software and AI foundations. Growing depth in AI infrastructure."
                        description={skillsSummary}
                    />
                    <p className="mt-6 text-sm text-quaternary">Evidence labels show where each skill was applied — no invented proficiency percentages.</p>
                    <div className="mt-10 md:mt-12">
                        <TShapedSkills />
                    </div>
                </ProfileSection>

                {/* 04 Experience */}
                <ProfileSection id="experience" tone="secondary">
                    <SectionHeading eyebrow={sectionEyebrow("experience")} title="Experience" description="Internships, research roles, and education." />
                    <div className="mt-12 max-w-4xl">
                        <ExperienceTimeline items={experience} />
                    </div>

                    <h3 className="mt-20 text-xl font-semibold text-primary">Projects that shaped my direction</h3>
                    <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <li key={project.title} className="flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-6 shadow-xs">
                                <div className="flex items-center justify-between gap-2">
                                    <Badge type="pill-color" color={statusColor[project.status]} size="sm">
                                        {project.status}
                                    </Badge>
                                    <span className="font-mono text-xs text-quaternary">{project.role}</span>
                                </div>
                                <h4 className="text-lg font-semibold text-primary">
                                    {project.href ? (
                                        <a
                                            href={project.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-start justify-between gap-2 hover:text-brand-secondary"
                                        >
                                            {project.title}
                                            <ArrowUpRight
                                                className="mt-1 size-5 shrink-0 text-fg-quaternary group-hover:text-fg-brand-primary"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    ) : (
                                        project.title
                                    )}
                                </h4>
                                <p className="text-md text-tertiary">{project.summary}</p>
                                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                                    {project.tags.map((tag) => (
                                        <Badge key={tag} type="modern" size="sm">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </ProfileSection>

                {/* 05 Certs */}
                <section id="certs" className="scroll-mt-16 bg-primary pt-16 md:pt-24">
                    <div className="mx-auto max-w-container px-4 md:px-8">
                        <SectionHeading
                            eyebrow={sectionEyebrow("certs")}
                            title="Credentials supporting the journey"
                            description="Professional certifications first, then learning, partner, and course badges — grouped by what they actually are."
                        />
                        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {professional.map((cert) => (
                                <li key={cert.name}>
                                    <a
                                        href={credentialUrl(cert)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group flex h-full items-start gap-4 rounded-2xl border-2 border-brand-500 bg-brand-primary p-6 transition duration-100 ease-linear hover:shadow-md"
                                    >
                                        {cert.image ? (
                                            <img src={cert.image} alt="" width={72} height={72} className="size-[72px] shrink-0 object-contain" />
                                        ) : (
                                            <FeaturedIcon icon={CheckVerified02} color="brand" theme="dark" size="lg" />
                                        )}
                                        <div className="flex-1">
                                            <p className="text-lg font-semibold text-primary">{cert.name}</p>
                                            <p className="mt-1 text-md text-tertiary">{cert.issuer}</p>
                                            <p className="mt-2 font-mono text-sm text-brand-secondary">
                                                {cert.date}
                                                {cert.note && ` · ${cert.note}`}
                                            </p>
                                        </div>
                                        <ArrowUpRight className="size-5 text-fg-quaternary group-hover:text-fg-brand-primary" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                            {credentialGroups.map((group) => (
                                <div key={group.type}>
                                    <h3 className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">{group.title}</h3>
                                    <ul className="mt-3 flex flex-col divide-y divide-secondary">
                                        {credentials
                                            .filter((c) => c.type === group.type)
                                            .map((c) => (
                                                <li key={c.name} className="flex items-baseline justify-between gap-3 py-2.5">
                                                    <span className="text-md text-secondary">{c.name}</span>
                                                    <span className="shrink-0 font-mono text-xs text-quaternary">{c.date}</span>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                    <CredentialsSocialProof />
                </section>

                {/* 06 Beyond */}
                <ProfileSection id="beyond" tone="secondary">
                    <SectionHeading
                        eyebrow={sectionEyebrow("beyond")}
                        title="Beyond the day job"
                        description="Recognition, research, writing, and intellectual property."
                    />

                    <h3 className="mt-12 font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">Recognition along the way</h3>
                    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {awards.map((award) => (
                            <li
                                key={`${award.title}-${award.event}-${award.project}`}
                                className="flex gap-4 rounded-2xl border border-secondary bg-primary p-5 shadow-xs"
                            >
                                <FeaturedIcon icon={Award01} color={award.title.startsWith("Gold") ? "warning" : "gray"} theme="light" size="md" />
                                <div>
                                    <p className="text-md font-semibold text-primary">{award.title}</p>
                                    <p className="text-sm text-secondary">{award.event}</p>
                                    <p className="mt-1 text-sm text-tertiary">
                                        {award.project}
                                        {award.detail && ` · ${award.detail}`}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
                        <article className="flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-6">
                            <FeaturedIcon icon={BookOpen01} color="brand" theme="light" size="md" />
                            <p className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">Research publication</p>
                            <h3 className="text-md font-semibold text-primary">{beyond.publication.title}</h3>
                            <p className="text-sm text-secondary">{beyond.publication.venue}</p>
                            <p className="text-sm text-tertiary">{beyond.publication.authors}</p>
                            <p className="text-sm text-tertiary">{beyond.publication.contribution}</p>
                        </article>
                        <article className="flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-6">
                            <FeaturedIcon icon={Edit05} color="brand" theme="light" size="md" />
                            <p className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">Writing</p>
                            <h3 className="text-md font-semibold text-primary">
                                {beyond.newsletter.name} <span className="font-normal text-tertiary">· {beyond.newsletter.platform}</span>
                            </h3>
                            <p className="text-sm text-tertiary">{beyond.newsletter.detail}</p>
                            <Button
                                color="link-color"
                                size="md"
                                href={site.links.linkedin}
                                target="_blank"
                                iconTrailing={ArrowUpRight}
                                className="mt-auto self-start"
                            >
                                Follow on LinkedIn
                            </Button>
                        </article>
                        <article className="flex flex-col gap-3 rounded-2xl border border-secondary bg-primary p-6">
                            <FeaturedIcon icon={FileCheck02} color="brand" theme="light" size="md" />
                            <p className="font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">Copyright & IP</p>
                            <h3 className="text-md font-semibold text-primary">{beyond.copyright.title}</h3>
                            <Badge type="pill-color" color="orange" size="sm">
                                {beyond.copyright.status}
                            </Badge>
                            <p className="text-sm text-tertiary">{beyond.copyright.detail}</p>
                            <Button
                                color="link-color"
                                size="md"
                                href={site.links.studypal}
                                target="_blank"
                                iconTrailing={ArrowUpRight}
                                className="mt-auto self-start"
                            >
                                utmstudypal.com
                            </Button>
                        </article>
                    </div>
                </ProfileSection>

                {/* 07 Blogs */}
                <ProfileSection id="blogs">
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            eyebrow={sectionEyebrow("blogs")}
                            title="Latest writing"
                            description="What I learn while building and troubleshooting software and infrastructure."
                        />
                        <Button size="lg" color="secondary" href="/blog" iconTrailing={ArrowRight} className="shrink-0">
                            View all posts
                        </Button>
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                        {posts.slice(0, 3).map((post) => (
                            <Simple01Vertical key={post.slug} article={toArticle(post)} />
                        ))}
                    </div>
                </ProfileSection>

                {/* 08 Contact */}
                <ContactSection id="contact" eyebrow={sectionEyebrow("contact")} />
            </main>

            <SiteFooter />
        </div>
    );
};
