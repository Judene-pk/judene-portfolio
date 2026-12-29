export interface SkillGroup {
  id: string;
  title: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "languages",
    title: "Programming & Development",
    skills: [
      "Java",
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    id: "design",
    title: "Design & Creative Technology",
    skills: ["Figma"],
  },
  {
    id: "version-control",
    title: "Version Control",
    skills: ["Git", "GitHub", "GitLab"],
  },
  {
    id: "environment",
    title: "Development Environments",
    skills: ["VS Code", "IntelliJ IDEA", "PyCharm"],
  },
  {
    id: "methodologies",
    title: "Development Methodologies",
    skills: ["Agile", "Scrum"],
  },
];