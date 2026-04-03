import { telegramAction } from "@/data/navigation";

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="home-title" className="anchor-target">
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.015))] px-6 py-10 shadow-[var(--shadow-ambient)] sm:px-10 sm:py-14 lg:px-16 lg:py-20">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute left-1/2 top-[-7rem] h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.16),transparent_72%)] blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_70%)] blur-3xl" />
          <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.35),transparent)]" />
          <div className="absolute inset-y-8 left-8 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.08),transparent)]" />
        </div>

        <div className="relative flex min-h-[calc(100svh-15rem)] flex-col items-center justify-center text-center sm:min-h-[calc(100svh-13rem)] lg:min-h-[calc(100svh-9rem)]">
          <div className="max-w-4xl">
            <h1
              id="home-title"
              className="mx-auto max-w-[12ch] text-balance text-[clamp(3.25rem,8vw,7rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              Speak English Clearly. Think Faster. Communicate Better.
            </h1>

            <p className="mx-auto mt-6 max-w-[38rem] text-balance text-lg text-[var(--foreground-muted)] sm:text-xl lg:text-[1.35rem]">
              Structured English programs for professionals who want confidence,
              clarity, and real conversational progress in just 16 lessons.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={telegramAction.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-w-56 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[linear-gradient(180deg,rgba(201,162,92,0.22),rgba(201,162,92,0.1))] px-6 py-3.5 text-sm uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition duration-200 hover:border-[var(--accent)] hover:bg-[linear-gradient(180deg,rgba(201,162,92,0.3),rgba(201,162,92,0.14))]"
              >
                Book a Trial Lesson
              </a>

              <a
                href="#courses"
                className="inline-flex min-w-56 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.02)] px-6 py-3.5 text-sm uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition duration-200 hover:border-[var(--accent-border)] hover:bg-[rgba(255,255,255,0.04)]"
              >
                Explore Courses
              </a>
            </div>

            <p className="mt-5 text-[0.75rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
              A1–C1 · 1-to-1 · Telegram booking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
