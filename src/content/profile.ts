/**
 * Portfolio copy, sourced from doc/Ivan_Tan_Portfolio_Master_Content.txt.
 * Keep claims within the evidence boundaries noted in that file.
 */

export const hero = {
    eyebrow: "Software Engineering → AI Engineering → AI Infrastructure",
    title: "Hi, I'm Ivan.",
    subtitle: "I build AI systems and explore the infrastructure that keeps them running.",
    summary:
        "Software Engineering undergraduate at UTM and AI Infrastructure Automation Intern at YTL AI Cloud. My experience spans AI agents, retrieval systems, research prototypes, and deployment automation — now with a deeper focus on Kubernetes, LLM serving, and reliable AI platforms.",
    statement: "I enjoy building things, understanding why they fail, and documenting what I learn while fixing them.",
};

export const about = {
    short: "I'm a UTM Software Engineering undergraduate with hands-on experience in AI agents, RAG, and backend systems. My current focus is Kubernetes and AI infrastructure: learning how to deploy, scale, and operate the AI applications I build.",
    paragraphs: [
        "I'm Ivan Tan Zheng Yu, a Software Engineering undergraduate at Universiti Teknologi Malaysia. I started with programming fundamentals and full-stack development before moving into AI engineering, where I built retrieval systems, AI agents, and applications that connect language models with real workflows.",
        "Through internships, research, and personal projects, I became increasingly interested in what happens after an AI application is built: how it is deployed, how requests reach it, how workloads scale, and how engineers diagnose failures. That curiosity brought me toward Linux, Kubernetes, networking, and AI infrastructure.",
        "I currently work as an AI Infrastructure Automation Intern at YTL AI Cloud. Alongside my internship, I practice Kubernetes administration and develop a personal inference platform to explore routing, autoscaling, GitOps, and observability.",
        "My longer-term direction is to work on reliable AI platforms, especially systems that host and serve LLM workloads on Kubernetes. I bring an application builder's understanding of AI workflows and a growing infrastructure skill set.",
    ],
    motivations: [
        "Turning practical problems into working software.",
        "Understanding systems beyond the application layer.",
        "Troubleshooting failures and explaining what caused them.",
        "Connecting model behavior, backend services, and infrastructure.",
        "Sharing useful lessons from real projects and hands-on labs.",
    ],
    howIWork:
        "I like to start with the problem, map the system, test assumptions, and document the outcome. I value clear evidence, practical trade-offs, and steady improvement.",
    reflection:
        "I didn't choose Kubernetes, Kubernetes chose me. The more I built, the more I wanted to understand how applications stay available, recover from failure, and scale beyond a single machine.",
    facts: [
        { label: "Based in", value: "Johor, Malaysia" },
        { label: "Education", value: "B.CS (Software Engineering) Hons, UTM · Dean's List" },
        { label: "Languages", value: "English, Mandarin Chinese, Bahasa Melayu" },
        { label: "Looking for", value: "AI infrastructure, platform, MLOps, DevOps & SRE roles" },
    ],
};

export const now = [
    {
        title: "AI Infrastructure Automation Intern at YTL AI Cloud",
        detail: "Operations tooling, incident intelligence, dashboards, reporting, and deployment automation. Internship runs to February 2027.",
    },
    {
        title: "Building an Inference SRE Kubernetes Platform",
        detail: "A personal platform exploring how AI inference workloads are routed, scaled, observed, and recovered. In development.",
    },
    {
        title: "Final-year research on tool selection in agentic LLMs",
        detail: "Studying how LoRA adaptation changes an LLM's tool-selection behavior, using activation patching and contrastive examples.",
    },
    {
        title: "Going deeper on Kubernetes networking",
        detail: "Hands-on labs with Cilium, Istio, Gateway API, and GitOps, building on the CKA I earned in November 2026.",
    },
];

export type Experience = {
    org: string;
    role: string;
    period: string;
    current?: boolean;
    kind: "work" | "research" | "education";
    summary: string;
    highlights: string[];
    tags: string[];
};

export const experience: Experience[] = [
    {
        org: "YTL AI Cloud",
        role: "AI Infrastructure Automation Intern",
        period: "Aug 2026 – Feb 2027",
        current: true,
        kind: "work",
        summary: "Operations tooling, incident intelligence, dashboards, reporting, and infrastructure-oriented automation.",
        highlights: [
            "Improved SLA visibility and error-budget presentation in an operations dashboard, including layouts for video-wall monitoring.",
            "Built daily/weekly reporting with multi-sheet Excel export and an interactive workbook preview, validated end-to-end with Playwright.",
            "Packaged the application in Docker behind Nginx with TLS, and prepared a separate staging environment.",
            "Designed AI-assisted operations tools: ticket enrichment and incident retrieval, an L1 copilot, and a shift-handover agent.",
        ],
        tags: ["Docker", "Nginx", "Playwright", "ExcelJS", "LLM orchestration"],
    },
    {
        org: "Universiti Teknologi Malaysia",
        role: "Research Assistant · System Designer — StudyPal",
        period: "Jan 2026 – Aug 2026",
        kind: "research",
        summary: "Adaptive, mastery-based learning with AI tutoring and LLM-guided orchestration.",
        highlights: [
            "Proposed the StudyPal research concept and led development of its experimental prototype.",
            "Architected AI pipelines for learning analytics, adaptive feedback, and knowledge tracking.",
            "Recognised with Gold at i-TIEC 2026, Silver at Digitex 2026, and Silver at NALI 2025.",
        ],
        tags: ["Multi-agent", "LLM routing", "Evaluation"],
    },
    {
        org: "Universiti Teknologi Malaysia",
        role: "Research Assistant · Technical Lead — AI Travel Buddy",
        period: "Oct 2025 – Aug 2026",
        kind: "research",
        summary: "Multi-agent travel assistance and dynamic itinerary generation.",
        highlights: [
            "Designed the multi-agent framework and orchestration, and led AI/system architecture work.",
            "Built retrieval-augmented pipelines on Qdrant and contributed to multimodal features and deployment integration.",
            "1st Runner-Up, UTM Ideathon 2025.",
        ],
        tags: ["Python", "RAG", "Qdrant", "Docker"],
    },
    {
        org: "Inistate",
        role: "AI Engineering Intern",
        period: "Jul 2025 – Oct 2025",
        kind: "work",
        summary: "Enterprise retrieval and workflow automation.",
        highlights: [
            "Engineered a pgvector-backed RAG pipeline with dynamic context windowing for domain-specific retrieval.",
            "Converted 100,000+ lines of unstructured workspace data into retrieval assets.",
            "Replaced legacy classification with lightweight LLM routing — reported 300% faster AI processing and ~90% lower AI operating cost.",
        ],
        tags: ["PostgreSQL", "pgvector", "RAG", "LLM routing"],
    },
    {
        org: "Universiti Teknologi Malaysia",
        role: "Bachelor of Computer Science (Software Engineering) with Honours",
        period: "Oct 2023 – Sep 2027 (expected)",
        kind: "education",
        summary: "Foundations in software engineering, AI applications, and research. Dean's List recognition.",
        highlights: [],
        tags: [],
    },
];

export const journey = [
    { year: "Year 1", title: "Foundations", detail: "Mathematics, C++, and algorithmic thinking — learning to break problems into steps." },
    { year: "Year 2", title: "Building applications", detail: "Java, Laravel, Next.js, and databases — connecting interfaces, backends, and data." },
    { year: "Year 3", title: "Building AI systems", detail: "RAG, multi-agent systems, LangGraph, Qdrant, and FastAPI — models that retrieve and use tools." },
    { year: "Year 4", title: "Understanding the platform", detail: "Linux, Kubernetes, GitOps, and LLM serving — how AI workloads run reliably." },
];

export type ProjectStatus = "In development" | "Research prototype" | "Completed internship work" | "Ongoing internship work" | "Research in progress";

export type Project = {
    title: string;
    status: ProjectStatus;
    summary: string;
    role: string;
    tags: string[];
    href?: string;
};

export const projects: Project[] = [
    {
        title: "Inference SRE Kubernetes Platform",
        status: "In development",
        summary: "A personal Kubernetes platform exploring how AI inference workloads are routed, scaled, observed, and recovered.",
        role: "Personal project",
        tags: ["Kubernetes", "Gateway API", "ArgoCD", "KEDA", "vLLM"],
    },
    {
        title: "StudyPal — Your AI Mentor for Smarter Study",
        status: "Research prototype",
        summary: "An AI-driven learning platform that identifies knowledge gaps, guides revision, and helps students work toward mastery.",
        role: "Research concept & system design",
        tags: ["Multi-agent", "Learning analytics", "LLM routing"],
        href: "https://utmstudypal.com",
    },
    {
        title: "Operations SLA Dashboard & Reporting",
        status: "Ongoing internship work",
        summary: "Turns ticket and service data into clearer monitoring views, error-budget reporting, and exportable workbooks.",
        role: "YTL AI Cloud",
        tags: ["ExcelJS", "Playwright", "Docker", "Nginx"],
    },
    {
        title: "AI Travel Buddy",
        status: "Research prototype",
        summary: "Multi-agent reasoning, retrieval, and contextual information combined for dynamic itinerary generation.",
        role: "Technical lead",
        tags: ["Multi-agent", "RAG", "Qdrant"],
    },
    {
        title: "Inistate AI Knowledge & Agent Automation",
        status: "Completed internship work",
        summary: "RAG and automation systems that turn unstructured enterprise knowledge into retrieval assets and AI-assisted workflows.",
        role: "AI Engineering Intern",
        tags: ["pgvector", "RAG", "LLM routing"],
    },
    {
        title: "Tool Selection in Agentic LLMs under LoRA",
        status: "Research in progress",
        summary: "Mechanistic interpretability of how LoRA adaptation changes an LLM's tool-selection behavior, using activation patching.",
        role: "Final-year research",
        tags: ["Llama 3.2-3B", "LoRA", "PyTorch"],
    },
];

export const awards = [
    { title: "Gold Award", event: "i-TIEC 2026", project: "StudyPal", detail: "B1 Sciences & Technology – Professional" },
    { title: "Gold Award", event: "i-TIEC 2026", project: "Jejak Masa", detail: "A1 Science & Technology – Students" },
    { title: "Silver Award", event: "Digitex 2026", project: "StudyPal", detail: "" },
    { title: "Silver Award", event: "NALI 2025, UTM", project: "StudyPal", detail: "New Academia Learning Innovation" },
    { title: "1st Runner-Up", event: "UTM Ideathon 2025", project: "AI Travel Buddy", detail: "" },
    { title: "Dean's List", event: "Universiti Teknologi Malaysia", project: "Academic recognition", detail: "" },
];

export const beyond = {
    publication: {
        title: "AI-Driven Mastery-Based Learning for Higher Education (StudyPal: Your AI Mentor for Smarter Study)",
        venue: "NALI 2025, Universiti Teknologi Malaysia",
        authors: "Othman, M. S., Yusuf, L. M., Kumaran, S. R., Tan, Z. Y., Samsudin, R., Shah, Z. A.",
        contribution: "Proposed the adaptive learning framework and developed the human–AI interaction interface.",
    },
    newsletter: {
        name: "AI Unblocked",
        platform: "LinkedIn newsletter",
        detail: "Practical lessons from building and troubleshooting software and infrastructure — what failed, how I investigated it, and what changed afterward.",
    },
    copyright: {
        title: "StudyPal",
        status: "Copyright documentation in progress",
        detail: "An AI-driven learning platform I contributed to through research concept development, system design, and prototype implementation. Developed with research collaborators at UTM.",
    },
};
