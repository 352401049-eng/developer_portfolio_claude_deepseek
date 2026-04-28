"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  UserCircle,
  Settings,
  BarChart3,
  LogOut,
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { label: "仪表盘", href: "/admin", icon: LayoutDashboard },
  { label: "项目管理", href: "/admin/projects", icon: FolderKanban },
  { label: "个人信息", href: "/admin/profile", icon: UserCircle },
  { label: "访问统计", href: "/admin/stats", icon: BarChart3 },
  { label: "系统设置", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <aside className="admin-sidebar flex flex-col">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <Link href="/admin" className="text-sm font-semibold">
          管理控制台
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors ${
                    active
                      ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                      : "text-[var(--color-muted)] hover:bg-gray-100 hover:text-[var(--color-foreground)]"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[var(--color-border)] px-3 py-3">
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-[var(--color-muted)] hover:bg-gray-100 hover:text-[var(--color-foreground)] transition-colors"
        >
          <LogOut size={17} />
          退出登录
        </button>
      </div>
    </aside>
  );
}
