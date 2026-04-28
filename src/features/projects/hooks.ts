"use client";

import { useState, useEffect, useCallback } from "react";
import type { Project, CreateProjectInput, UpdateProjectInput } from "./types";
import * as api from "./api";

/**
 * Hook for managing the project list in the admin panel.
 * Handles loading, error, and CRUD operations.
 */
export function useAdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.getAdminProjects();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "加载项目列表失败");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const addProject = useCallback(
    async (data: CreateProjectInput) => {
      const created = await api.createProject(data);
      setProjects((prev) => [...prev, created]);
      return created;
    },
    []
  );

  const editProject = useCallback(
    async (data: UpdateProjectInput) => {
      const updated = await api.updateProject(data);
      setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      return updated;
    },
    []
  );

  const removeProject = useCallback(async (id: string) => {
    await api.deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const reorderProjects = useCallback(
    async (orderedIds: string[]) => {
      // Optimistic update
      const previous = [...projects];
      const ordered = orderedIds
        .map((id) => projects.find((p) => p.id === id))
        .filter((p): p is Project => !!p);
      setProjects(ordered);

      try {
        await api.updateSortOrder(orderedIds);
      } catch {
        // Rollback on failure
        setProjects(previous);
        throw new Error("更新排序失败");
      }
    },
    [projects]
  );

  return {
    projects,
    isLoading,
    error,
    refresh: fetchProjects,
    addProject,
    editProject,
    removeProject,
    reorderProjects,
  };
}

/**
 * Hook for public project display.
 */
export function usePublicProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .getProjects()
      .then(setProjects)
      .finally(() => setIsLoading(false));
  }, []);

  return { projects, isLoading };
}
