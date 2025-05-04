export interface ProjectName {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  name: string;
  componentCount: number;
  requirementCount: number;
  progress: number;
  isStarred: boolean;
  createdAt: string;
  deletedAt?: string;
}

export enum Plan {
  TRIAL = 'trial',
  BASIC = 'basic',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export interface Profile {
  name: string;
  email: string;
  avatar: string;
}

export interface User {
  user: Profile;
  plan: Plan;
  projects: Project[];
  trash: Project[];
  starred: ProjectName[];
}
