/** Numbered sections of the full profile page, in order. Drives the header nav and section eyebrows. */
export const profileSections = [
    { id: "about", label: "About" },
    { id: "now", label: "Now" },
    { id: "strengths", label: "Strengths" },
    { id: "experience", label: "Experience" },
    { id: "certs", label: "Certs" },
    { id: "beyond", label: "Beyond" },
    { id: "blogs", label: "Blogs" },
    { id: "contact", label: "Contact" },
] as const;

export type ProfileSectionId = (typeof profileSections)[number]["id"];

/** "01 / About" style label for a section. */
export const sectionEyebrow = (id: ProfileSectionId) => {
    const index = profileSections.findIndex((section) => section.id === id);
    return `${String(index + 1).padStart(2, "0")} / ${profileSections[index].label}`;
};
