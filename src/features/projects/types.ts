export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  coverUrl: string | null;
  tags: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectInput {
  title: string;
  summary: string;
  description: string;
  coverUrl?: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  isPublished: boolean;
  isFeatured: boolean;
}

export interface UpdateProjectInput extends Partial<CreateProjectInput> {
  id: string;
}
