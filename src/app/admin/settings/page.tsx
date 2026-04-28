"use client";

import { useState, useEffect } from "react";

interface Settings {
  siteTitle: string;
  siteDescription: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    siteTitle: "",
    siteDescription: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        setSettings({
          siteTitle: data.siteTitle || "",
          siteDescription: data.siteDescription || "",
        });
      })
      .catch(() => {});
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setMessage("设置已保存。");
      } else {
        setMessage("保存失败，请重试。");
      }
    } catch {
      setMessage("发生错误，请重试。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-h2">系统设置</h1>

      <form onSubmit={handleSave} className="max-w-lg space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">网站标题</label>
          <input
            type="text"
            value={settings.siteTitle}
            onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
            className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">网站描述</label>
          <textarea
            value={settings.siteDescription}
            onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
            rows={3}
            className="w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </div>

        {message && (
          <p className={`text-sm ${message.includes("已保存") ? "text-green-600" : "text-red-600"}`}>
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-[var(--color-accent)] px-6 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isSaving ? "保存中..." : "保存设置"}
        </button>
      </form>
    </div>
  );
}
