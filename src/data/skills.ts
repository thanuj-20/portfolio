export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "layout",
    skills: ["React", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["Python", "FastAPI", "Express", "REST APIs"]
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MongoDB", "Firebase", "Cosmos DB"]
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: ["Kubernetes", "CI/CD", "GitHub Actions", "Google Cloud"]
  },
  {
    title: "AI & ML",
    icon: "brain",
    skills: ["Scikit-learn", "OpenAI", "Hugging Face"]
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: ["Git", "VS Code", "Figma", "Postman", "Jupyter"]
  }
];
