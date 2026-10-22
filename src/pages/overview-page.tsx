import { ArrowDown, ArrowRight, ArrowUpRight, CheckVerified02, MarkerPin01 } from "@untitledui/icons";
import { Box, BrainCircuit, ShipWheel } from "lucide-react";
import { Button } from "@/components/base/buttons/button";
import { GitHub } from "@/components/foundations/social-icons";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { ContactSection } from "@/components/site/contact-section";
import { CredentialsSocialProof } from "@/components/site/credentials-social-proof";
import { IntroVideo } from "@/components/site/intro-video";
import { PlatformDiagram } from "@/components/site/platform-diagram";
import { RetroBackdrop } from "@/components/site/retro-backdrop";
import { SectionHeading } from "@/components/site/section-heading";
import { TShapedSkills } from "@/components/site/t-shaped-skills";
import { professionalCertifications } from "@/content/credentials";
import { about, experience, hero, projects } from "@/content/profile";
import { site } from "@/content/site";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { posts, toArticle } from "@/lib/blog";

const projectIcons = [ShipWheel, BrainCircuit, Box];

export const OverviewPage = () => {
    useDocumentTitle();
    return (
        <>
            <section className="portfolio-hero relative isolate overflow-hidden">
                <RetroBackdrop />
                <div className="page-shell">
                    <div className="hero-layout">
                        <BlurFade delay={0.05}>
                            <div className="availability">
                                <span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="availability-divider" /> <span>Remote / Singapore</span>
                            </div>
                            <p className="hero-intro">Hello, world. I'm</p>
                            <h1 className="hero-name">
                                Ivan Tan<span>.</span>
                            </h1>
                            <h2 className="hero-role">
                                Building AI systems.
                                <br />
                                <span>Going deeper into infrastructure.</span>
                            </h2>
                            <p className="hero-description">
                                From agents and retrieval to the platforms that keep them running. Software engineer, curious builder, and AI infrastructure
                                practitioner in the making.
                            </p>
                            <div className="hero-actions">
                                <Button size="lg" href="/profile" iconTrailing={ArrowUpRight} className="primary-cta">
                                    Explore my profile
                                </Button>
                                <Button
                                    size="lg"
                                    color="secondary"
                                    href={site.links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    iconLeading={<GitHub data-icon size={18} />}
                                >
                                    GitHub
                                </Button>
                            </div>
                            <p className="hero-location">
                                <MarkerPin01 className="size-3.5" /> {site.location}
                                <span>·</span> {site.graduation}
                            </p>
                        </BlurFade>
                        <BlurFade delay={0.2} className="hero-visual">
                            <PlatformDiagram />
                        </BlurFade>
                    </div>
                    <div className="hero-footnote">
                        <span>APPLICATION THINKING. INFRASTRUCTURE CURIOSITY.</span>
                        <a href="#strengths">
                            Discover the T <ArrowDown className="size-3.5" />
                        </a>
                    </div>
                </div>
            </section>

            <div className="context-strip">
                <div className="page-shell context-grid">
                    <div>
                        <span className="micro-label">CURRENTLY</span>
                        <strong>
                            YTL AI Cloud <span className="status-dot" />
                        </strong>
                        <p>AI Infrastructure Automation Intern</p>
                    </div>
                    <div>
                        <span className="micro-label">FOUNDATION</span>
                        <strong>Software Engineering</strong>
                        <p>Universiti Teknologi Malaysia · Class of 2027</p>
                    </div>
                    <div>
                        <span className="micro-label">DIRECTION</span>
                        <strong>AI → Infrastructure</strong>
                        <p>Kubernetes · LLM serving · Reliable systems</p>
                    </div>
                </div>
            </div>

            <section id="intro" className="intro-section">
                <div className="page-shell intro-layout">
                    <div>
                        <SectionHeading eyebrow="01 / A quick introduction" title="Beyond the résumé." />
                        <p className="about-copy">Who I am, what I’m building, and why I’m following my curiosity into AI infrastructure.</p>
                        <span className="micro-label intro-duration">A LITTLE CONTEXT, IN 60 SECONDS ↗</span>
                    </div>
                    <IntroVideo />
                </div>
            </section>

            <section id="strengths" className="portfolio-section skills-section">
                <div className="page-shell">
                    <div className="section-topline">
                        <SectionHeading
                            eyebrow="02 / The skill set"
                            title={
                                <>
                                    Broad foundations.
                                    <br />A deeper direction.
                                </>
                            }
                        />
                        <p className="section-aside">
                            An application builder's perspective.
                            <br />A growing infrastructure skill set.
                        </p>
                    </div>
                    <TShapedSkills />
                    <div className="section-bottomline">
                        <p>Built through internships, research, projects, and hands-on labs.</p>
                        <Button color="link-color" href="/profile#strengths" iconTrailing={ArrowUpRight}>
                            Explore the full skill set
                        </Button>
                    </div>
                </div>
            </section>

            <section id="projects" className="portfolio-section projects-section">
                <div className="page-shell">
                    <div className="section-topline">
                        <SectionHeading eyebrow="03 / Selected work" title="Learning by building." />
                        <Button color="link-gray" href="/profile#experience" iconTrailing={ArrowUpRight}>
                            All projects & experience
                        </Button>
                    </div>
                    <div className="project-grid">
                        {projects.slice(0, 3).map((project, i) => {
                            const Icon = projectIcons[i];
                            return (
                                <a
                                    key={project.title}
                                    className="project-card"
                                    href={project.href || "/profile#experience"}
                                    target={project.href ? "_blank" : undefined}
                                    rel={project.href ? "noreferrer" : undefined}
                                >
                                    <div className={`project-art project-art-${i}`} aria-hidden="true">
                                        <span className="project-art-label">{["INFRASTRUCTURE / 01", "APPLIED AI / 02", "OPERATIONS / 03"][i]}</span>
                                        <Icon size={66} strokeWidth={1} />
                                        <div className="project-art-lines">
                                            <i />
                                            <i />
                                            <i />
                                        </div>
                                    </div>
                                    <div className="project-body">
                                        <span className="micro-label">{project.status}</span>
                                        <h3>
                                            {project.title}
                                            <ArrowUpRight className="size-5 shrink-0" />
                                        </h3>
                                        <p>{project.summary}</p>
                                        <div className="project-tags">
                                            {project.tags.slice(0, 3).map((tag) => (
                                                <span key={tag}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="about" className="portfolio-section">
                <div className="page-shell about-layout">
                    <div>
                        <SectionHeading
                            eyebrow="04 / Behind the work"
                            title={
                                <>
                                    Curiosity is the
                                    <br />
                                    common thread.
                                </>
                            }
                        />
                        <p className="about-copy">{about.short}</p>
                        <blockquote>“{hero.statement}”</blockquote>
                        <Button color="link-color" href="/profile#about" iconTrailing={ArrowRight}>
                            A little more about me
                        </Button>
                    </div>
                    <div className="experience-list">
                        <div className="list-heading">
                            <span className="micro-label">THE JOURNEY SO FAR</span>
                            <span>2023 — NOW</span>
                        </div>
                        {experience.map((item) => (
                            <div key={item.role} className="experience-row">
                                <span className={`experience-dot ${item.current ? "is-current" : ""}`} />
                                <p className="micro-label">
                                    {item.period}
                                    {item.current && <span className="current-label">CURRENT</span>}
                                </p>
                                <h3>{item.org}</h3>
                                <p>{item.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className="portfolio-section credentials-section">
                <div className="page-shell">
                    <div className="section-topline">
                        <SectionHeading eyebrow="05 / Continuing to learn" title="Knowledge, put into practice." />
                        <Button color="link-gray" href="/profile#certs" iconTrailing={ArrowUpRight}>
                            All credentials
                        </Button>
                    </div>
                    <div className="certification-grid">
                        {professionalCertifications.map((cert) => (
                            <div className="certification-card" key={cert.name}>
                                {cert.image ? (
                                    <img className="certification-badge" src={cert.image} alt="" width={72} height={72} />
                                ) : (
                                    <div className="certification-mark">
                                        <CheckVerified02 className="size-7" />
                                    </div>
                                )}
                                <div>
                                    <span className="micro-label">{cert.issuer}</span>
                                    <h3>{cert.name}</h3>
                                    <p>
                                        {cert.date}
                                        {cert.note ? ` · ${cert.note}` : ""}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <CredentialsSocialProof title="More from my learning journey" />
            </section>

            <section className="portfolio-section writing-section">
                <div className="page-shell">
                    <div className="section-topline">
                        <SectionHeading eyebrow="06 / Field notes" title="Build. Break. Understand. Share." />
                        <Button color="link-gray" href="/blog" iconTrailing={ArrowUpRight}>
                            Visit the blog
                        </Button>
                    </div>
                    <div className="writing-grid">
                        {posts.slice(0, 2).map((post) => (
                            <Simple01Vertical key={post.slug} article={toArticle(post)} />
                        ))}
                    </div>
                </div>
            </section>
            <ContactSection eyebrow="07 / Get in touch" />
        </>
    );
};
