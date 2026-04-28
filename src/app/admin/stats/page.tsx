export default function AdminStatsPage() {
  return (
    <div>
      <h1 className="mb-2 text-h2">访问统计</h1>
      <p className="mb-8 text-[var(--color-muted)]">
        访问统计功能将在 v1.1 版本上线，届时你可以查看页面浏览量、访客趋势和来源分析等数据。
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">总浏览量</p>
          <p className="mt-1 text-3xl font-bold text-gray-300">—</p>
        </div>

        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">今日访客</p>
          <p className="mt-1 text-3xl font-bold text-gray-300">—</p>
        </div>

        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">平均停留</p>
          <p className="mt-1 text-3xl font-bold text-gray-300">—</p>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-dashed border-[var(--color-border)] bg-gray-50 p-12 text-center">
        <p className="text-[var(--color-muted)]">趋势图表将在 v1.1 版本中呈现</p>
      </div>
    </div>
  );
}
