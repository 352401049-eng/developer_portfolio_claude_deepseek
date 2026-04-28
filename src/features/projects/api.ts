import type { Project, CreateProjectInput, UpdateProjectInput } from "./types";

/**
 * Fetch published projects for public display.
 * Featured projects are returned first, then sorted by sortOrder descending.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch("/api/projects", {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

/**
 * Fetch a single project by slug.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`/api/projects/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

/**
 * Admin: fetch all projects (including unpublished, excluding soft-deleted).
 */
export async function getAdminProjects(): Promise<Project[]> {
  const res = await fetch("/api/admin/projects");
  if (!res.ok) throw new Error("获取项目列表失败");
  return res.json();
}

/**
 * Admin: create a new project.
 */
export async function createProject(data: CreateProjectInput): Promise<Project> {
  const res = await fetch("/api/admin/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "创建项目失败");
  }
  return res.json();
}

/**
 * Admin: update an existing project.
 */
export async function updateProject(data: UpdateProjectInput): Promise<Project> {
  const { id, ...rest } = data;
  const res = await fetch(`/api/admin/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(rest),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "更新项目失败");
  }
  return res.json();
}

/**
 * Admin: soft-delete a project.
 */
export async function deleteProject(id: string): Promise<void> {
  const res = await fetch(`/api/admin/projects/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "删除项目失败");
  }
}

/**
 * Admin: update project sort order.
 */
export async function updateSortOrder(orderedIds: string[]): Promise<void> {
  const res = await fetch("/api/admin/projects/sort", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderedIds }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "更新排序失败");
  }
}

/**
 * Admin: upload a file (image).
 */
export async function uploadFile(file: File): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "文件上传失败");
  }
  return res.json();
}
