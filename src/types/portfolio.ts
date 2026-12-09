export type Profile = {
  name: string;
  /** One or two sentences in first person, shown under the name. Facts, not adjectives. */
  intro: string;
  /** Optional line about what roles you're open to and from when. Hidden when null. */
  availability: string | null;
  email: string | null;
  linkedin: string | null;
  github: string | null;
  location: string | null;
  resumeUrl: string | null;
};

export type TeamMember = {
  name: string;
  role: string;
};

export type Metric = {
  label: string;
  value: string;
};

export type ProjectCategory = "software" | "ai" | "research" | "product" | "security";

export type ProjectLink = {
  label: string;
  url: string;
  type: "live" | "github" | "huggingface" | "paper" | "external";
};

export type ProjectMedia = {
  type: "image" | "video" | "embed";
  src: string;
  alt?: string;
  poster?: string;
  title?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** "selected" projects lead the homepage index; "earlier" ones sit in a shorter list below it. */
  tier: "selected" | "earlier";
  /** Plain label for what the thing is, e.g. "Internal tool in production". */
  kind: string;
  /** The single result worth reading first, shown in the homepage index. */
  result?: string;
  /** Where or for whom the work was done, when that matters. */
  context?: string;
  period?: string;
  status?: string;
  description: string;
  problem?: string;
  solution?: string;
  contribution?: string;
  role?: string;
  team?: TeamMember[];
  technologies: string[];
  metrics?: Metric[];
  thumbnail?: string;
  media?: ProjectMedia[];
  links?: ProjectLink[];
};

export type Publication = {
  title: string;
  authors: string[];
  publisher: string;
  venue: string;
  year: number;
  volume?: string;
  pages?: string;
  doi?: string;
  url?: string;
  /** Slug of the project page that explains the paper, if there is one. */
  projectSlug?: string;
};

export type Experience = {
  company: string;
  role: string;
  team?: string;
  location?: string;
  employmentType?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  highlights: string[];
  technologies?: string[];
};

export type Education = {
  degree: string;
  university: string;
  specialization?: string;
  startDate: string;
  endDate?: string;
  /** True while the degree is still in progress. */
  expected?: boolean;
  gpa?: string;
  honors?: string[];
};

export type SkillCategory = {
  title: string;
  skills: string[];
};
