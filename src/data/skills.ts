import { SkillCategory } from "@/types/portfolio";

// Ordered by how much I use each group day to day.
export const skills: SkillCategory[] = [
  {
    title: "Most used",
    skills: ["Java", "Spring Boot", "React", "Python", "REST APIs", "Git", "Postman", "Google Apps Script"],
  },
  {
    title: "Data",
    skills: ["PostgreSQL", "SQL Server (stored procedures, reporting)", "MySQL", "Schema and ERD design"],
  },
  {
    title: "AI and ML",
    skills: ["Gemini API", "LLM evaluation", "PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "YOLOv8", "Time-series forecasting"],
  },
  {
    title: "Maintained, not primary",
    skills: ["C#/.NET (middleware API)", "PHP"],
  },
];
