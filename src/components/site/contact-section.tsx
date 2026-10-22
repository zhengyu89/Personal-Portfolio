import type { FormEvent } from "react";
import { Mail01, MarkerPin01, Send01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { TextArea } from "@/components/base/textarea/textarea";
import { GitHub, LinkedIn } from "@/components/foundations/social-icons";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { site } from "@/content/site";

const channels = [
    { title: "Email", detail: "The fastest way to reach me.", link: { label: site.email, href: `mailto:${site.email}` }, icon: Mail01 },
    {
        title: "LinkedIn",
        detail: "Let's connect professionally.",
        link: { label: "in/zhengyu-tan", href: site.links.linkedin },
        icon: () => <LinkedIn size={20} />,
    },
    {
        title: "GitHub",
        detail: "Code, labs, and experiments.",
        link: { label: "github.com/zhengyu89", href: site.links.github },
        icon: () => <GitHub size={20} />,
    },
    { title: "Location", detail: `${site.location}. ${site.availability}.`, icon: MarkerPin01 },
];

/** Opens the visitor's email client with the message pre-filled — no backend needed on a static site. */
function sendViaEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface ContactSectionProps {
    id?: string;
    eyebrow?: string;
}

/** Untitled UI-style contact section: form on the left, contact channels on the right. */
export const ContactSection = ({ id = "contact", eyebrow = "Contact" }: ContactSectionProps) => (
    <section id={id} className="contact-section scroll-mt-20 bg-secondary py-16 md:py-24">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-16 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col">
                <span className="flex items-center gap-2 font-mono text-sm font-semibold tracking-wide text-brand-secondary uppercase">
                    <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    {eyebrow}
                </span>
                <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">Let’s build something meaningful.</h2>
                <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">
                    I'm interested in AI infrastructure, Kubernetes platforms, LLM serving, and engineering work that connects intelligent applications with
                    reliable systems. If you're working in these areas, I'd be glad to connect.
                </p>

                <form onSubmit={sendViaEmail} className="mt-10 flex flex-col gap-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <Input name="name" label="Name" placeholder="Your name" size="md" isRequired />
                        <Input name="email" type="email" label="Email" placeholder="you@company.com" size="md" isRequired />
                    </div>
                    <TextArea name="message" label="Message" placeholder="What would you like to talk about?" rows={5} isRequired />
                    <div className="flex flex-col gap-3">
                        <Button type="submit" size="xl" iconTrailing={Send01}>
                            Send message
                        </Button>
                        <p className="text-sm text-tertiary">This opens your email app with the message ready to send to {site.email}.</p>
                    </div>
                </form>
            </div>

            <ul className="grid grid-cols-1 content-start gap-x-8 gap-y-10 sm:grid-cols-2 lg:pt-28">
                {channels.map((channel) => (
                    <li key={channel.title} className="flex flex-col items-start">
                        <FeaturedIcon icon={channel.icon} color="brand" theme="light" size="lg" />
                        <h3 className="mt-4 text-lg font-semibold text-primary">{channel.title}</h3>
                        <p className="mt-1 text-md text-tertiary">{channel.detail}</p>
                        {channel.link && (
                            <a
                                href={channel.link.href}
                                target={channel.link.href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className="mt-3 rounded-xs text-md font-semibold break-all text-brand-secondary outline-focus-ring hover:text-brand-secondary_hover focus-visible:outline-2"
                            >
                                {channel.link.label}
                            </a>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
