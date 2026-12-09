import { site } from "./site";

export type CredentialType = "Professional certification" | "Learning badge" | "Partner badge" | "Course badge";

export type Credential = {
    name: string;
    /** Short label shown on the placeholder until a badge image is added. */
    short: string;
    issuer: string;
    date: string;
    type: CredentialType;
    /** Badge image in /public, e.g. "/badges/cilium-egress-gateway.png". Leave empty to show the placeholder. */
    image: string;
    /** Individual Credly verification URL. Falls back to the Credly profile. */
    url?: string;
    note?: string;
};

/** A badge's public verification page on Credly, from the badge ID in its Credly URL. */
const badge = (id: string) => `https://www.credly.com/badges/${id}/public_url`;

// Badge images are in /public/badges (480px copies; originals in doc/badges-original).
export const credentials: Credential[] = [
    {
        name: "Certified Kubernetes Administrator (CKA)",
        url: badge("c3dc5403-df5b-4eec-9c99-a040817a2462"),
        short: "CKA",
        issuer: "The Linux Foundation",
        date: "Nov 2026",
        type: "Professional certification",
        image: "/badges/cka-certified-kubernetes-administrator.png",
    },
    {
        name: "AWS Certified Machine Learning Engineer – Associate",
        url: badge("8719e21e-ac86-4a79-8bc0-8c0e40458bb5"),
        short: "AWS MLE",
        issuer: "Amazon Web Services",
        date: "May 2025",
        type: "Professional certification",
        image: "/badges/aws-certified-machine-learning-engineer-associate.png",
        note: "Valid until May 2028",
    },
    { name: "Foundations: Kubernetes Networking & Cilium", short: "Cilium", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/foundations-kubernetes-networking-cilium.png", url: badge("42f17aad-07c3-4801-abbe-45995a49625b") },
    { name: "Cilium Egress Gateway", short: "Egress", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/cilium-egress-gateway.png", url: badge("0857a91b-04b2-48d0-a4fb-0fc4b038b003") },
    { name: "Cilium Flow Encryption", short: "WireGuard", issuer: "Isovalent", date: "Sep 2026", type: "Learning badge", image: "/badges/cilium-flow-encryption.png", url: badge("d3b076fb-25d4-47ad-93f3-dd61a3657031") },
    { name: "Claude Partner Badge – Claude Code", short: "Claude", issuer: "Anthropic", date: "Sep 2026", type: "Partner badge", image: "/badges/claude-partner-badge-claude-code.png", url: badge("49beb8d5-f3bf-4c59-88ec-d2926243f31d") },
    { name: "Computer Vision and Image Processing Essentials", short: "CV", issuer: "IBM · Coursera", date: "Mar 2025", type: "Course badge", image: "/badges/computer-vision-and-image-processing-essentials.png", url: badge("63542cb6-06c6-4538-a593-02b90ced4f11") },
    { name: "Deep Learning Essentials with Keras", short: "Keras", issuer: "IBM · Coursera", date: "Mar 2025", type: "Course badge", image: "/badges/deep-learning-essentials-with-keras.png", url: badge("f714070b-7847-4c7e-b5fc-ac7c26168fb7") },
    { name: "Machine Learning with Python", short: "ML", issuer: "IBM · Coursera", date: "Sep 2024", type: "Course badge", image: "/badges/machine-learning-with-python.png", url: badge("83475ca4-35f4-45ff-96cf-213bbcc4ba22") },
    { name: "Python for Data Science and AI", short: "Python", issuer: "IBM · Coursera", date: "Sep 2024", type: "Course badge", image: "/badges/python-for-data-science-and-ai.png", url: badge("cabf400b-4047-403f-8012-2c044be059ee") },
];

export const credentialUrl = (credential: Credential) => credential.url || site.links.credly;

export const professionalCertifications = credentials.filter((c) => c.type === "Professional certification");
