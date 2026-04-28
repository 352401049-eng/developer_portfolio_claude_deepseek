import type { Profile } from "./types";

/**
 * Fetch public profile data.
 */
export async function getProfile(): Promise<Profile | null> {
  try {
    const res = await fetch("/api/profile", {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

/**
 * Update profile (admin only, requires auth session).
 */
export async function updateProfile(data: Partial<Profile>): Promise<Profile> {
  const res = await fetch("/api/admin/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "更新个人信息失败");
  }

  return res.json();
}
