import { Experience } from "@/types/portfolio";

export const experience: Experience[] = [
  {
    company: "PT Bank Hibank Indonesia",
    role: "IT Developer Intern",
    team: "Tech Modernization and Middleware",
    employmentType: "Internship",
    location: "Jakarta",
    startDate: "Feb 2026",
    current: true,
    highlights: [
      "Built a Gemini API tool in Google Apps Script that cut CV screening from about 10 minutes to about 13 seconds per CV for the Human Capital department.",
      "Shipped four production HR apps on my own for 10+ staff: CV screening, a letter generator with automated emails, a recruitment tracker and an internal job board.",
      "Built backend and frontend modules for a Biller Management platform (React, Spring Boot, PostgreSQL) that replaces a legacy PHP/MySQL mPOS, and co-designed its schema with a staff engineer.",
      "Mapped HTTP 404/500 biller responses to failed transactions, which the SOA layer reads to reverse the customer's balance automatically.",
      "Traced production logs for biller top-ups during the core banking upgrade from Temenos R12 to R24, and produce the monthly QRIS analysis from SQL Server for management and Board reporting.",
    ],
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "SQL Server", "Google Apps Script", "Gemini API", "C#/.NET", "Postman"],
  },
  {
    company: "Aula Simfonia Jakarta",
    role: "Independent security researcher",
    employmentType: "Responsible disclosure",
    location: "Jakarta",
    startDate: "Mar 2026",
    endDate: "Apr 2026",
    highlights: [
      "Found and reported two flaws in a live e-ticketing API: a payment bypass, and an insecure direct object reference that exposed 18,000+ sequential orders.",
      "Wrote a reproducible Postman proof of concept and remediation guidance, verified the vendor's patch, and received an official acknowledgment.",
    ],
    technologies: ["API security", "Postman", "Browser dev tools"],
  },
  {
    company: "DataAnnotation",
    role: "AI evaluator",
    employmentType: "Freelance",
    location: "Remote",
    startDate: "Mar 2026",
    current: true,
    highlights: [
      "Design rubrics that score LLM outputs on coding quality, reasoning, factual accuracy and instruction following.",
      "Test models in live multi-turn sessions and write edge-case prompts that expose failure modes. The work is under NDA, so models and tasks aren't named.",
    ],
    technologies: ["LLM evaluation", "Prompt design"],
  },
];
