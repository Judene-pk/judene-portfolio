export interface Project {
  id: string;
  name: string;
  category: string;
  action: string;
}

export const projects: readonly Project[] = [
  {
    id: "tone",
    name: "Tone & Tie",
    category: "Handwoven accessories",
    action: "Design a keychain",
  },
  {
    id: "akiko",
    name: "Akiko Nexus",
    category: "Smart agriculture web app",
    action: "Explore the farm",
  },
  {
    id: "food",
    name: "Restaurant Guide",
    category: "Android app",
    action: "Find a favourite",
  },
  {
    id: "campus",
    name: "CampusSpace",
    category: "Campus room booking",
    action: "Book a room",
  },
];