import { site } from "./site";

export type CredentialType = "Professional certification" | "Learning badge" | "Partner badge" | "Course badge";

export type Credential = {
    name: string;
    /** Short label shown on the placeholder until a badge image is added. */
    short: string;
    issuer: string;
    date: string;
    type: CredentialType;
    /** Badge image in /public, e.g. "/badges/cka.png". Leave empty to show the placeholder. */
    image: string;
    /** Individual Credly verification URL. Falls back to the Credly profile. */
    url?: string;
    note?: string;
};

// Badge images are in /public/badges (480px copies; originals in doc/badges-original).
// TODO: add the CKA badge image (set `image` on the CKA entry), and each badge's own Credly URL as `url`.
export const credentials: Credential[] = [
    {
        name: "Certified Kubernetes Administrator (CKA)",
        short: "CKA",
        issuer: "CNCF / The Linux Foundation",
        date: "Oct 2026",
        type: "Professional certification",
        image: "",
    },
    {
        name: "AWS Certified Machine Learning Engineer – Associate",
        short: "AWS MLE",
        issuer: "Amazon Web Services",
        date: "May 2025",
        type: "Professional certification",
        image: "/badges/aws-certified-machine-learning-engineer-associate.png",
        note: "Valid until May 2028",
    },
    { name: "Foundations: Kubernetes Networking & Cilium", short: "Cilium", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/foundations-kubernetes-networking-cilium.png" },
    { name: "Cilium Egress Gateway", short: "Egress", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/cilium-egress-gateway.png" },
    { name: "Cilium Flow Encryption", short: "WireGuard", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/cilium-flow-encryption.png" },
    { name: "Claude Partner Badge – Claude Code", short: "Claude", issuer: "Anthropic", date: "Sep 2026", type: "Partner badge", image: "/badges/claude-partner-badge-claude-code.png" },
    { name: "Computer Vision and Image Processing Essentials", short: "CV", issuer: "IBM · Coursera", date: "Mar 2025", type: "Course badge", image: "/badges/computer-vision-and-image-processing-essentials.png" },
    { name: "Deep Learning Essentials with Keras", short: "Keras", issuer: "IBM · Coursera", date: "Mar 2025", type: "Course badge", image: "/badges/deep-learning-essentials-with-keras.png" },
    { name: "Machine Learning with Python", short: "ML", issuer: "IBM · Coursera", date: "Sep 2024", type: "Course badge", image: "/badges/machine-learning-with-python.png" },
    { name: "Python for Data Science and AI", short: "Python", issuer: "IBM · Coursera", date: "Sep 2024", type: "Course badge", image: "/badges/python-for-data-science-and-ai.png" },
];

export const credentialUrl = (credential: Credential) => credential.url || site.links.credly;

export const professionalCertifications = credentials.filter((c) => c.type === "Professional certification");
