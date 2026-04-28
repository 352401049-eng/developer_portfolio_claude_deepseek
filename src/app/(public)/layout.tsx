import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "开发者作品集",
    template: "%s | 开发者作品集",
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      {children}
      <footer className="border-t border-[var(--color-border)] py-8 text-center text-sm text-[var(--color-muted)]">
        <div className="mx-auto max-w-content px-6">
          <p>&copy; {new Date().getFullYear()} &middot; 基于 Next.js 构建</p>
        </div>
      </footer>
    </main>
  );
}
