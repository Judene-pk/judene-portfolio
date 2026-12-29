export interface Experiment {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  status: string;
  url?: string;
}

export const experiments: readonly Experiment[] = [
  {
    id: "java-lab",
    title: "Java Engineering Lab",
    category: "Personal learning",
    description:
      "An ongoing exploration of Java fundamentals, problem-solving and software engineering principles.",
    technologies: ["Java", "Git", "GitHub"],
    status: "Ongoing",
    url: "https://github.com/Judene-pk/java-engineering-lab",
  },
  {
    id: "full-stack",
    title: "Full-Stack Development Labs",
    category: "Academic coursework",
    description:
      "Practical exercises exploring asynchronous programming, REST APIs, server-side development and frontend integration.",
    technologies: [
      "JavaScript",
      "Node.js",
      "Express",
      "React",
    ],
    status: "Coursework",
  },
  {
    id: "devops",
    title: "DevOps & Automation",
    category: "Academic coursework",
    description:
      "Experiments with continuous integration, build automation and version control workflows.",
    technologies: ["Jenkins", "Git", "GitHub"],
    status: "Coursework",
  },
  {
    id: "machine-learning",
    title: "Machine Learning Exploration",
    category: "Technical experiment",
    description:
      "Exploring classification models, data analysis and model evaluation through a heart disease dataset.",
    technologies: [
      "Python",
      "Logistic Regression",
      "Data Analysis",
    ],
    status: "Experiment",
  },
  {
    id: "mobile",
    title: "Mobile Development Labs",
    category: "Academic coursework",
    description:
      "Exploring mobile interfaces, local databases, location services and application functionality.",
    technologies: [
      "Kotlin",
      "Android",
      "React Native",
    ],
    status: "Coursework",
  },
];