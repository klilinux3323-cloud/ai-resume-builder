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
  level: number;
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

export type ResumeData = {
  id?: string;
  title: string;
  template: string;
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  createdAt?: string;
  updatedAt?: string;
};

export type TemplateType = "modern" | "classic" | "minimal" | "creative";
