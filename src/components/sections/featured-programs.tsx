import { featuredPrograms } from "@/data/programs";

const cardLayouts = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
] as const;

const cardHeights = [
  "lg:min-h-[34rem]",
  "lg:min-h-[31rem]",
  "lg:min-h-[31rem]",
  "lg:min-h-[34rem]",
] as const;

const visualVariants = [
  "bg-[radial-gradient(circle_at_top_left,rgba(201,162,92,0.22),transparent_36%),linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))]",
  "bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_40%),linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))]",
  "bg-[radial-gradient(circle_at_top_right,rgba(201,162,92,0.16),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.075),rgba(255,255,255,0.02))]",
  "bg-[radial-gradient(circle_at_center,rgba(201,162,92,0.18),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]",
] as const;

export function FeaturedProgramsSection() {
  return (
    <section aria-labelledby="featured-programs-title" className="anchor-target">
      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-[-8rem] h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.14),transparent_72%)] blur-3xl" />
          <div className="absolute bottom-[-7rem] left-[-5rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.28),transparent)]" />
        </div>

        <div className="relative">
          <div className="max-w-3xl">
            <h2
              id="featured-programs-title"
              className="max-w-[12ch] text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              Featured Programs
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:gap-6">
            {featuredPrograms.map((program, index) => (
              <article
                key={program.title}
                className={`group relative flex min-h-[28rem] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.015))] p-5 shadow-[var(--shadow-panel)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-6 ${cardLayouts[index]} ${cardHeights[index]}`}
              >
                <div aria-hidden="true" className="absolute inset-0">
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%,rgba(0,0,0,0.16))]" />
                  <div className="absolute inset-x-6 top-6 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.28),transparent)]" />
                  <div className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.08),transparent)]" />
                </div>

                <div className="relative flex h-full flex-col">
                  <div
                    className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${visualVariants[index]}`}
                  >
                    <div className="absolute inset-0 opacity-80">
                      <div className="absolute left-4 top-4 h-px w-24 bg-[linear-gradient(90deg,rgba(255,255,255,0.5),transparent)]" />
                      <div className="absolute bottom-4 right-4 h-px w-28 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.38))]" />
                      <div className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(201,162,92,0.35),transparent)]" />
                      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(255,255,255,0.08)]" />
                    </div>

                    <div className="relative flex h-[13rem] flex-col justify-between rounded-[calc(var(--radius-md)-0.35rem)] border border-[rgba(255,255,255,0.06)] bg-[linear-gradient(135deg,rgba(7,7,7,0.9),rgba(21,21,21,0.72))] p-4 sm:h-[14rem]">
                      <div className="flex items-start justify-between gap-4">
                        <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[0.68rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                          Aurelius collection
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
                        <div className="space-y-3">
                          <div className="h-14 w-full rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.06)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]" />
                          <div className="h-8 w-[72%] rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.06)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))]" />
                        </div>

                        <div className="grid gap-2 text-[0.68rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)] sm:justify-items-end">
                          <span>{program.meta}</span>
                          <span className="text-[var(--foreground-muted)]">Premium program</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                      {program.meta}
                    </p>

                    <h3 className="mt-3 max-w-[13ch] text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]">
                      {program.title}
                    </h3>

                    <p className="mt-4 max-w-[34rem] text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)]">
                      {program.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                      <span className="text-[0.68rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                        View the full placement flow
                      </span>

                      <a
                        href={program.href}
                        aria-label={`${program.title} — View Program`}
                        className="inline-flex items-center justify-center rounded-full border border-[var(--accent-border)] bg-[linear-gradient(180deg,rgba(201,162,92,0.18),rgba(201,162,92,0.08))] px-4 py-2 text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[linear-gradient(180deg,rgba(201,162,92,0.26),rgba(201,162,92,0.12))]"
                      >
                        View Program
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
