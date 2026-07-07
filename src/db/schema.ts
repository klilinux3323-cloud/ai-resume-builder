import { pgTable, text, timestamp, uuid, jsonb, integer } from "drizzle-orm/pg-core";

export const resumes = pgTable("resumes", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull().default("Untitled Resume"),
  template: text("template").notNull().default("modern"),
  personalInfo: jsonb("personal_info").notNull().default({}),
  summary: text("summary").default(""),
  experience: jsonb("experience").notNull().default([]),
  education: jsonb("education").notNull().default([]),
  skills: jsonb("skills").notNull().default([]),
  projects: jsonb("projects").notNull().default([]),
  certifications: jsonb("certifications").notNull().default([]),
  languages: jsonb("languages").notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Resume = typeof resumes.$inferSelect;
export type NewResume = typeof resumes.$inferInsert;

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  jobTitle?: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
  description?: string;
};

export type SkillItem = {
  id: string;
  name: string;
  level: number; // 1-5
  category: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  technologies: string;
  url?: string;
  startDate?: string;
  endDate?: string;
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export type LanguageItem = {
  id: string;
  name: string;
  proficiency: string;
};
