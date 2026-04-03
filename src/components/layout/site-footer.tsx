import { primaryNavigation, telegramAction } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="pb-6">
      <div className="page-gutter">
        <div className="content-shell">
          <div className="surface-panel px-5 py-5 sm:px-8 sm:py-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-1">
                <span className="eyebrow">Aurelius English</span>
                <span className="text-sm text-[var(--foreground-muted)]">
                  Footer shell for the anchor-driven homepage.
                </span>
              </div>

              <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-2">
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

            <div className="fine-divider my-5" />

            <div className="flex flex-col gap-2 text-xs uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)] sm:flex-row sm:items-center sm:justify-between">
              <span>Section anchors are wired for the later content build-out.</span>
              <span>© 2026 Aurelius English</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
