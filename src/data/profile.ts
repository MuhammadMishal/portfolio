import type { Profile } from "@/types";

/**
 * Central place for your personal details.
 * Fill in the empty values as you're ready — the UI handles missing values gracefully.
 */
export const profile: Profile = {
  name: "Muhammad Mishal",
  shortName: "MM",
  role: "Aspiring Software Developer",
  tagline: "Building the Web. Exploring Technology. Solving Problems.",
  description:
    "I'm an aspiring software developer passionate about building modern web applications, exploring programming languages, and solving real-world problems through technology.",

  // TODO: add your real details below ------------------------------------
  email: "muhammadmishal0001@gmail.com", // e.g. "you@example.com"
  githubUsername: "MuhammadMishal", // e.g. "octocat"  → enables live GitHub data
  linkedinUrl: "https://www.linkedin.com/in/muhammad-mishal-461b8839a/", // e.g. "https://www.linkedin.com/in/your-handle"
  resumeUrl: "/Resume.pdf", // put a PDF in /public and set e.g. "/resume.pdf"
  profileImage: null, // import a photo from src/assets and pass it here
  // ----------------------------------------------------------------------

  availability: "Available for Opportunities",
  interests: [
    "Full Stack Web Development",
    "the MERN Stack",
    "Python",
    "Java",
    "Competitive Programming",
  ],
};

/** Optional endpoint (e.g. Formspree) to deliver contact-form messages. */
export const contactConfig: { formEndpoint: string | null } = {
  formEndpoint: null,
};
