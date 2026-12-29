export interface Engagement {
  name: string;
  role: string;
  period: string;
  description: string;
}

export interface ExperienceGroup {
  id: string;
  organization: string;
  category: string;
  engagements: readonly Engagement[];
}