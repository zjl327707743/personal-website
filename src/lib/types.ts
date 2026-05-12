export type SocialLinks = {
  github: string;
  linkedin: string;
  twitter: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  featured?: boolean;
};

export type Profile = {
  name: string;
  title: string;
  rotatingTitles: string[];
  subtitle: string;
  email: string;
  location: string;
  description: string;
  socials: SocialLinks;
  skills: Skill[];
  experience: ExperienceItem[];
  projects: Project[];
};

export type BlogPost = {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
  tags: string[];
  content: string;
};

export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
};
