"use client";

import { useState } from "react";
import { Save, X, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { Profile, SocialLink, Skill, Experience } from "@/features/profile/types";
import { updateProfile } from "@/features/profile/api";

interface ProfileEditorProps {
  initialData?: Profile;
}

export function ProfileEditor({ initialData }: ProfileEditorProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [titleLine, setTitleLine] = useState(initialData?.titleLine || "");
  const [bio, setBio] = useState(initialData?.bio || "");
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(
    initialData?.socialLinks || []
  );
  const [skills, setSkills] = useState<Skill[]>(initialData?.skills || []);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      await updateProfile({
        name,
        titleLine,
        bio,
        socialLinks,
        skills,
        experiences: initialData?.experiences || [],
      });
      setMessage("个人信息已更新。");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "更新失败，请重试");
    } finally {
      setIsSaving(false);
    }
  }

  function addSocialLink() {
    setSocialLinks([...socialLinks, { platform: "", url: "", icon: "link" }]);
  }

  function updateSocialLink(index: number, field: keyof SocialLink, value: string) {
    const updated = [...socialLinks];
    updated[index] = { ...updated[index], [field]: value };
    setSocialLinks(updated);
  }

  function removeSocialLink(index: number) {
    setSocialLinks(socialLinks.filter((_, i) => i !== index));
  }

  function addSkill() {
    setSkills([...skills, { name: "", category: "前端" }]);
  }

  function updateSkill(index: number, field: keyof Skill, value: string) {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    setSkills(updated);
  }

  function removeSkill(index: number) {
    setSkills(skills.filter((_, i) => i !== index));
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <Input
        label="姓名"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <Input
        label="一句话介绍"
        value={titleLine}
        onChange={(e) => setTitleLine(e.target.value)}
        required
        placeholder="例如：全栈工程师"
      />

      <div>
        <label className="mb-1 block text-sm font-medium">个人简介（Markdown）</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={6}
          className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
          placeholder="使用 Markdown 撰写个人简介..."
          required
        />
      </div>

      {/* Social Links */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium">社交链接</label>
          <Button type="button" variant="ghost" size="sm" onClick={addSocialLink}>
            <Plus size={14} className="mr-1" />
            添加
          </Button>
        </div>
        {socialLinks.map((link, i) => (
          <div key={i} className="mb-2 flex gap-2">
            <select
              value={link.icon}
              onChange={(e) => updateSocialLink(i, "icon", e.target.value)}
              className="w-28 rounded-md border border-[var(--color-border)] px-2 py-2 text-sm"
            >
              <option value="github">GitHub</option>
              <option value="linkedin">LinkedIn</option>
              <option value="email">邮箱</option>
              <option value="blog">博客</option>
              <option value="twitter">Twitter</option>
            </select>
            <input
              type="text"
              value={link.platform}
              onChange={(e) => updateSocialLink(i, "platform", e.target.value)}
              placeholder="标签"
              className="w-24 rounded-md border border-[var(--color-border)] px-2 py-2 text-sm"
            />
            <input
              type="url"
              value={link.url}
              onChange={(e) => updateSocialLink(i, "url", e.target.value)}
              placeholder="https://..."
              className="flex-1 rounded-md border border-[var(--color-border)] px-2 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => removeSocialLink(i)}
              className="rounded p-1.5 text-[var(--color-muted)] hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium">技能标签</label>
          <Button type="button" variant="ghost" size="sm" onClick={addSkill}>
            <Plus size={14} className="mr-1" />
            添加
          </Button>
        </div>
        {skills.map((skill, i) => (
          <div key={i} className="mb-2 flex gap-2">
            <input
              type="text"
              value={skill.name}
              onChange={(e) => updateSkill(i, "name", e.target.value)}
              placeholder="技能名称"
              className="flex-1 rounded-md border border-[var(--color-border)] px-2 py-2 text-sm"
            />
            <select
              value={skill.category}
              onChange={(e) => updateSkill(i, "category", e.target.value)}
              className="w-32 rounded-md border border-[var(--color-border)] px-2 py-2 text-sm"
            >
              <option value="前端">前端</option>
              <option value="后端">后端</option>
              <option value="工具">工具</option>
              <option value="云服务">云服务</option>
            </select>
            <button
              type="button"
              onClick={() => removeSkill(i)}
              className="rounded p-1.5 text-[var(--color-muted)] hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {message && (
        <p className={`text-sm ${message.includes("已更新") ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSaving}>
          <Save size={16} className="mr-1.5" />
          {isSaving ? "保存中..." : "保存个人信息"}
        </Button>
      </div>
    </form>
  );
}
