export default function Loading() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-8 text-[var(--foreground)]">
      <div className="mx-auto max-w-6xl animate-pulse space-y-6">
        <div className="h-14 w-72 rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--line)]" />
        <div className="h-48 rounded-[24px] bg-[var(--surface)] ring-1 ring-[var(--line)]" />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="h-36 rounded-[20px] bg-[var(--surface)] ring-1 ring-[var(--line)]" />
          <div className="h-36 rounded-[20px] bg-[var(--surface)] ring-1 ring-[var(--line)]" />
          <div className="h-36 rounded-[20px] bg-[var(--surface)] ring-1 ring-[var(--line)]" />
        </div>
      </div>
    </main>
  );
}
