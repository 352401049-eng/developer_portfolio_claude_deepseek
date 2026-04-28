import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-4 text-h2">项目未找到</h1>
      <p className="mb-8 text-[var(--color-muted)]">
        你查找的项目不存在或已被移除。
      </p>
      <Link
        href="/"
        className="rounded-lg bg-[var(--color-accent)] px-6 py-2.5 text-white transition-opacity hover:opacity-90"
      >
        返回首页
      </Link>
    </div>
  );
}
