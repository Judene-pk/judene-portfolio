export interface RepositoryLink {
  readonly label: string;
  readonly url: string;
}

export interface Experiment {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly status: string;
  readonly repositories: readonly RepositoryLink[];
}

const coursework = "https://github.com/judene-13/";

export const experiments: readonly Experiment[] = [
  {
    id: "java-lab",
    title: "Java Engineering Lab",
    category: "Personal learning",
    description:
      "An ongoing exploration of Java fundamentals, problem-solving and software engineering principles.",
    technologies: ["Java", "Git", "GitHub"],
    status: "Ongoing",
    repositories: [
      {
        label: "Java Engineering Lab",
        url: "https://github.com/Judene-pk/java-engineering-lab",
      },
    ],
  },
  {
    id: "employee-management",
    title: "Employee Management System",
    category: "Full-stack development",
    description:
      "A full-stack application exploring employee management, database operations and frontend-backend integration.",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    status: "Academic project",
    repositories: [
      {
        label: "Frontend application",
        url: coursework + "101503637_comp3123_assignment2_reactjs",
      },
      {
        label: "Full-stack assignment 1",
        url: coursework + "101503637_COMP3123_Assignment1",
      },
    ],
  },
  {
    id: "gomoku",
    title: "Gomoku",
    category: "Object-oriented programming",
    description:
      "An implementation of the five-in-a-row strategy game, exploring object-oriented design, board management and game logic.",
    technologies: ["Java", "OOP", "Game Logic"],
    status: "Academic project",
    repositories: [
      {
        label: "Gomoku",
        url: coursework + "Gomoku",
      },
    ],
  },
  {
    id: "shadow-quest",
    title: "Shadow Quest",
    category: "Game development",
    description:
      "A Python adventure game exploring player interactions, combat mechanics and dungeon exploration.",
    technologies: ["Python", "Game Logic"],
    status: "Academic project",
    repositories: [
      {
        label: "Shadow Quest",
        url: coursework + "Shadow-Quest",
      },
    ],
  },
  {
    id: "restaurant-guide",
    title: "Restaurant Guide",
    category: "Mobile development",
    description:
      "An Android application exploring restaurant discovery, navigation and the organization of restaurant information.",
    technologies: ["Kotlin", "Android"],
    status: "Academic project",
    repositories: [
      {
        label: "Restaurant Guide",
        url: coursework + "RestaurantsGuide",
      },
      {
        label: "Restaurant Guide — Fork",
        url: coursework + "RestaurantGuide",
      },
    ],
  },
  {
    id: "pay-calculator",
    title: "Employee Pay Calculator",
    category: "Mobile development",
    description:
      "Mobile application exercises exploring employee pay calculations, overtime logic and input validation.",
    technologies: ["Kotlin", "JavaScript", "React Native"],
    status: "Coursework",
    repositories: [
      {
        label: "Mobile assignment 1",
        url: coursework + "101503637_COMP3074_Assignment1",
      },
      {
        label: "Mobile assignment 2",
        url: coursework + "101503637_comp3074_assignment2",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development Labs",
    category: "Academic coursework",
    description:
      "Exploring mobile interfaces, local databases, location services and application functionality.",
    technologies: ["Kotlin", "Android", "React Native"],
    status: "Coursework",
    repositories: [
      {
        label: "COMP3074 — Mobile Development",
        url: coursework + "COMP3074",
      },
    ],
  },
  {
    id: "full-stack",
    title: "Full-Stack Development Labs",
    category: "Academic coursework",
    description:
      "Practical exercises exploring asynchronous programming, REST APIs, server-side development and frontend integration.",
    technologies: ["JavaScript", "Node.js", "Express", "React"],
    status: "Coursework",
    repositories: [
      {
        label: "COMP3123 — Full-Stack Development",
        url: coursework + "Comp3123",
      },
      {
        label: "Lab Test 1",
        url: coursework + "101503637_comp3123_labtest1",
      },
      {
        label: "Lab Test 2",
        url: coursework + "101503637_comp3123_labtest2",
      },
    ],
  },
  {
    id: "todo-list",
    title: "To-Do List",
    category: "Web development",
    description:
      "A small web project exploring interface structure, styling and task organization.",
    technologies: ["CSS", "Web Development"],
    status: "Project",
    repositories: [
      {
        label: "To-Do List",
        url: coursework + "To-do-list",
      },
    ],
  },
  {
    id: "python-labs",
    title: "Python Programming Labs",
    category: "Academic coursework",
    description:
      "Practical exercises developing Python programming fundamentals and computational problem-solving skills.",
    technologies: ["Python"],
    status: "Coursework",
    repositories: [
      {
        label: "COMP2152 — Python Labs",
        url: coursework + "COMP2152_Labs",
      },
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Python Coursework",
    category: "Academic coursework",
    description:
      "Exploring Python programming, data analysis and problem-solving through assignments and a term project.",
    technologies: ["Python", "Jupyter Notebook", "Data Analysis"],
    status: "Forked coursework",
    repositories: [
      {
        label: "Assignment 1 — Fork",
        url: coursework + "COMP2152_Assignment-1",
      },
      {
        label: "Assignment 2 — Fork",
        url: coursework + "COMP2152_Assignment-2",
      },
      {
        label: "Term Project — Fork",
        url: coursework + "COMP2152_Term_Project",
      },
    ],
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
    repositories: [],
  },
  {
    id: "devops",
    title: "DevOps & Automation",
    category: "Academic coursework",
    description:
      "Experiments with continuous integration, build automation and version control workflows.",
    technologies: ["Jenkins", "Git", "GitHub", "CI/CD"],
    status: "Coursework",
    repositories: [
      {
        label: "COMP3104 — DevOps",
        url: coursework + "comp3104",
      },
      {
        label: "DevOps Assignment 2",
        url: coursework + "101503637_COMP_3104_assignment2",
      },
      {
        label: "DevOps Group Repository — Fork",
        url: coursework + "DevOps",
      },
    ],
  },
  {
    id: "kubernetes",
    title: "Kubernetes Exercise",
    category: "DevOps coursework",
    description:
      "A practical introduction to container orchestration and Kubernetes tooling.",
    technologies: ["Kubernetes", "DevOps"],
    status: "Forked exercise",
    repositories: [
      {
        label: "Kubernetes Exercise — Fork",
        url: coursework + "DevOps_Kubernetes_exercise9",
      },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    category: "Academic coursework",
    description:
      "Exploring server-side JavaScript, Express applications and MongoDB integration.",
    technologies: ["Node.js", "Express", "MongoDB", "Mongoose"],
    status: "Forked exercise",
    repositories: [
      {
        label: "Node.js, Express & Mongoose — Fork",
        url: coursework + "nodejs_express_mongoose",
      },
    ],
  },
];