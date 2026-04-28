"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { Project } from "@/features/projects/types";
import * as api from "@/features/projects/api";

interface ProjectFormProps {
  initialData?: Project;
}

export function ProjectForm({ initialData }: ProjectFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const [title, setTitle] = useState(initialData?.title || "");
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [githubUrl, setGithubUrl] = useState(initialData?.githubUrl || "");
  const [demoUrl, setDemoUrl] = useState(initialData?.demoUrl || "");
  const [isPublished, setIsPublished] = useState(initialData?.isPublished ?? false);
  const [isFeatured, setIsFeatured] = useState(initialData?.isFeatured ?? false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  function handleAddTag() {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput("");
    }
  }

  function handleRemoveTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  function handleTagKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      if (isEditing && initialData) {
        await api.updateProject({
          id: initialData.id,
          title,
          summary,
          description,
          tags,
          githubUrl: githubUrl || undefined,
          demoUrl: demoUrl || undefined,
          isPublished,
          isFeatured,
        });
      } else {
        await api.createProject({
          title,
          summary,
          description,
          tags,
          githubUrl: githubUrl || undefined,
          demoUrl: demoUrl || undefined,
          isPublished,
          isFeatured,
        });
      }
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存项目失败");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <Input
        label="项目名称"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        placeholder="请输入项目名称"
      />

      <div>
        <label className="mb-1 block text-sm font-medium">项目简介</label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={2}
          className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
          placeholder="项目的简短描述"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">详细描述（Markdown）</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={8}
          className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm font-mono focus:border-[var(--color-accent)] focus:outline-none"
          placeholder="使用 Markdown 撰写详细的项目描述..."
          required
        />
      </div>

      {/* Tags */}
      <div>
        <label className="mb-1 block text-sm font-medium">技术标签</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            className="flex-1 rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
            placeholder="添加标签后按回车"
          />
          <Button type="button" variant="secondary" size="sm" onClick={handleAddTag}>
            添加
          </Button>
        </div>
        {tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-red-500"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <Input
        label="GitHub 地址"
        value={githubUrl}
        onChange={(e) => setGithubUrl(e.target.value)}
        placeholder="https://github.com/username/repo"
      />

      <Input
        label="演示地址"
        value={demoUrl}
        onChange={(e) => setDemoUrl(e.target.value)}
        placeholder="https://demo.example.com"
      />

      {/* Toggles */}
      <div className="flex gap-8">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="rounded border-[var(--color-border)]"
          />
          已发布
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="rounded border-[var(--color-border)]"
          />
          精选项目
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isSaving}>
          <Save size={16} className="mr-1.5" />
          {isSaving ? "保存中..." : isEditing ? "更新项目" : "创建项目"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
        >
          取消
        </Button>
      </div>
    </form>
  );
}
