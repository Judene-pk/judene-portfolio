export interface Engagement {
  name: string;
  role: string;
  period: string;
  description: string;
}

export interface ExperienceGroup {
  id: string;
  organization: string;
  period: string;
  role?: string;
  description?: string;
  engagements?: readonly Engagement[];
}

export const experiences: readonly ExperienceGroup[] = [
  {
    id: "riipen",
    organization: "Riipen Labs",
    period: "Client projects · 2026",
    engagements: [
      {
        name: "The Tech Effect",
        role: "Technical Lead & Operations Lead",
        period: "Nov – Dec 2026",
        description:
          "I led our review of customer onboarding. We recommended a shorter survey and phased email verification so people could explore the product sooner.",
      },
      {
        name: "2nd Nature Safety Consulting",
        role: "Technical & Operations Lead",
        period: "Mar – Apr 2026",
        description:
          "I assessed staffing and scheduling risks and recommended a process for onboarding trainers and setting workload limits.",
      },
      {
        name: "AYD Internet Marketing",
        role: "Technical & Operations Lead",
        period: "Mar – Apr 2026",
        description:
          "I researched customer segments across technology, SaaS, skilled trades, B2B and e-commerce.",
      },
      {
        name: "Jill Hewlett Inc.",
        role: "Technical & Operations Lead",
        period: "Jan – Feb 2026",
        description:
          "I contributed research and analysis to a brief on the client's growth strategy.",
      },
    ],
  },
  {
    id: "fcj",
    organization: "FCJ Refugee Centre",
    period: "May – Jun 2026",
    role: "Web Editor & Communications Intern",
    description:
      "Managed digital content and website updates, developed newsletters and promotional materials, and contributed to community outreach initiatives. Collaborated with program managers to communicate essential resources, support public awareness campaigns and improve the accessibility of information.",
  },
  {
    id: "act-green",
    organization: "ACT Green Fund · Internship",
    period: "Feb – Apr 2026",
    role: "WordPress Developer",
    description:
      "Improved website navigation, interactive components and content organization using WordPress and Elementor. Developed automated email onboarding workflows through MailPoet, focusing on usability, digital engagement and efficient communication.",
  },
];