import { ResumeData } from "./types";

export const defaultResumeData: ResumeData = {
  title: "My Resume",
  template: "modern",
  personalInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    jobTitle: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
};

export const SKILL_LEVELS = ["Beginner", "Elementary", "Intermediate", "Advanced", "Expert"];
export const LANGUAGE_PROFICIENCY = ["Basic", "Conversational", "Professional", "Fluent", "Native"];
export const SKILL_CATEGORIES = ["Technical", "Soft Skills", "Tools", "Languages", "Domain", "Other"];

export const TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary with accent colors",
    colors: ["#6366f1", "#8b5cf6"],
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout",
    colors: ["#1e293b", "#334155"],
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and elegant typography",
    colors: ["#0f172a", "#64748b"],
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold and distinctive design",
    colors: ["#0891b2", "#0e7490"],
  },
];
