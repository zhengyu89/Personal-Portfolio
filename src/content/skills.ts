/**
 * T-shaped skills: broad software & AI foundations (the bar), growing depth in Kubernetes (the stem).
 * Evidence labels instead of proficiency percentages, per the master content file.
 * In `detail` strings, wrap a phrase in **double asterisks** to bold it.
 */

export type Evidence = "Workplace" | "Projects" | "Research" | "Hands-on labs" | "In development";

export type BreadthSkill = {
    title: string;
    /** Shorter title for the compact phone tiles. */
    short: string;
    points: string[];
};

export type Branch = {
    title: string;
    pills: string[];
    detail: string;
    evidence: Evidence;
};

/** The bar of the T. */
export const breadth: BreadthSkill[] = [
    {
        title: "Software development",
        short: "Software dev",
        points: ["Python-first: APIs, automation, research", "FastAPI · Django · Next.js · Laravel", "Flutter apps, Playwright testing"],
    },
    {
        title: "AI engineering & agents",
        short: "AI & agents",
        points: ["RAG on pgvector & Qdrant", "Multi-agent orchestration (LangGraph, ADK)", "LLM routing, ~90% lower AI cost (reported)"],
    },
    {
        title: "ML & research",
        short: "ML research",
        points: ["LoRA tool-selection research", "Activation patching & evaluation design", "Co-authored NALI 2025 paper"],
    },
    {
        title: "Cloud & delivery",
        short: "Cloud & delivery",
        points: ["AWS ML Engineer – Associate", "Docker + Nginx + TLS deployments", "Git, CI/CD, GitHub Actions"],
    },
    {
        title: "Operations tooling",
        short: "Ops tooling",
        points: ["SLA dashboards & error budgets", "Excel reporting validated with Playwright", "AI-assisted ticket triage & handover"],
    },
];

/** The core of the stem. */
export const core = {
    label: "Growing depth",
    title: "Kubernetes",
    summary: "My specialisation: deploying, scaling, and operating the AI applications I build — practised in labs and a personal inference platform.",
    pills: ["★ CKA", "Cilium Foundations", "Egress Gateway", "Flow Encryption"],
};

/** Branches off the stem, laid out left/right in pairs. */
export const branches: Branch[] = [
    {
        title: "Administration",
        pills: ["CKA"],
        detail: "Workloads, RBAC, storage, **kubeadm upgrades and etcd snapshot/restore** — drilled for the CKA.",
        evidence: "Hands-on labs",
    },
    {
        title: "Networking",
        pills: ["Cilium"],
        detail: "**Cilium** LB IPAM, Egress Gateway, WireGuard and Hubble; Gateway API, NetworkPolicy and Istio mTLS.",
        evidence: "Hands-on labs",
    },
    {
        title: "Inference",
        pills: ["vLLM"],
        detail: "**Gateway API inference routing** (InferencePool/EPP), vLLM and KEDA autoscaling in my personal platform.",
        evidence: "In development",
    },
    {
        title: "Reliability",
        pills: ["GitOps"],
        detail: "**SLA dashboards and error budgets** at YTL AI Cloud; Helm, Kustomize and ArgoCD for delivery.",
        evidence: "Workplace",
    },
];

export const skillsSummary =
    "Python, RAG, and AI agents are my established foundation. Kubernetes, networking, GitOps, and LLM serving are my growing specialization. Together, they help me understand both the AI application and the platform it depends on.";
