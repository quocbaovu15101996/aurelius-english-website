const whyAureliusCards = [
  {
    title: "Fast Progress",
    text: "Move up one level in 16 focused lessons with a structured speaking-first system.",
  },
  {
    title: "Conversational Focus",
    text: "Lessons built around live communication, discussion, argumentation, and clarity in real speech.",
  },
  {
    title: "Clear Structure",
    text: "Every course follows a logical system that is easy to follow and designed for consistent results.",
  },
  {
    title: "Real-World English",
    text: "Learn English for work, travel, international communication, content, and everyday confidence.",
  },
] as const;

export function WhyAureliusSection() {
  return (
    <section id="courses" aria-labelledby="courses-title" className="anchor-target">
      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute left-[-6rem] top-[-5rem] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.12),transparent_70%)] blur-3xl" />
          <div className="absolute right-[-4rem] bottom-[-4rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.3),transparent)]" />
          <div className="absolute inset-y-8 left-0 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.06),transparent)]" />
        </div>

        <div className="relative">
          <div className="max-w-3xl">
            <span className="eyebrow">02</span>
            <h2
              id="courses-title"
              className="mt-3 max-w-[11ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              Why Aurelius English
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-5">
            {whyAureliusCards.map((card, index) => (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6 shadow-[var(--shadow-panel)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-7"
              >
                <div aria-hidden="true" className="absolute inset-0">
                  <div className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgba(201,162,92,0.22),transparent)] opacity-70" />
                  <div className="absolute left-0 top-0 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.12),transparent_72%)] blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="relative flex h-full flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="mt-1 h-px flex-1 bg-[linear-gradient(90deg,rgba(255,255,255,0.12),transparent)]" />
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <h3 className="max-w-[12ch] text-[1.45rem] font-medium leading-[var(--lh-tight)] tracking-[var(--tracking-tight)] sm:text-[1.7rem]">
                      {card.title}
                    </h3>

                    <p className="max-w-[28ch] text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)] sm:max-w-[32ch]">
                      {card.text}
                    </p>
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
