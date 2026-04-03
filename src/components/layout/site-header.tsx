import { primaryNavigation, telegramAction } from "@/data/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="page-gutter pt-4">
        <div className="content-shell">
          <div className="surface-panel flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <a
              href="#home"
              className="flex items-baseline gap-3 self-start whitespace-nowrap"
            >
              <span className="text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-muted)]">
                Aurelius
              </span>
              <span className="text-sm text-[var(--foreground)]">English</span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="flex flex-wrap items-center gap-2 lg:justify-center"
            >
              {primaryNavigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full border border-transparent px-3 py-2 text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={telegramAction.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)]"
            >
              {telegramAction.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
