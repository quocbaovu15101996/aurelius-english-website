const howItWorksSteps = [
  {
    title: "Trial Lesson",
    text: "Start with a personalized evaluation and a short live conversation.",
  },
  {
    title: "Custom Placement",
    text: "Get placed into the right program based on your level and goals.",
  },
  {
    title: "Structured Progress",
    text: "Follow a focused 1-to-1 system built for real speaking improvement.",
  },
] as const;

const teachingHighlights = [
  "No boring grammar overload",
  "Conversation-first structure",
  "Logic, vocabulary, and confidence together",
] as const;

const resultsStats = [
  {
    value: "160+",
    label: "Students reached goals",
  },
  {
    value: "2000+",
    label: "Teaching hours",
  },
  {
    value: "4+",
    label: "Years’ experience",
  },
] as const;

const panelClass =
  "relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] shadow-[var(--shadow-panel)]";

export function AboutStackSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="anchor-target">
      <h2 id="about-title" className="sr-only">
        About Aurelius English
      </h2>

      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute left-1/2 top-[-6rem] h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.12),transparent_72%)] blur-3xl" />
          <div className="absolute bottom-[-5rem] right-[-4rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.3),transparent)]" />
          <div className="absolute inset-y-8 right-0 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.06),transparent)]" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="eyebrow">03</span>
            <div className="fine-divider flex-1" />
          </div>

          <div className="mt-8 grid gap-5">
            <article className={`${panelClass} px-6 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                    01
                  </span>
                  <h3 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]">
                    How It Works
                  </h3>
                </div>

                <p className="max-w-[20rem] text-sm text-[var(--foreground-muted)] sm:text-right">
                  A concise, structured path from first conversation to steady speaking progress.
                </p>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {howItWorksSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[rgba(7,7,7,0.42)] p-5"
                  >
                    <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h4 className="mt-4 text-[1.15rem] font-medium leading-[var(--lh-tight)] tracking-[var(--tracking-tight)]">
                      {step.title}
                    </h4>

                    <p className="mt-3 text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)]">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <div className="grid gap-5 lg:grid-cols-2">
              <article className={`${panelClass} px-6 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8`}>
                <div className="max-w-2xl">
                  <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                    02
                  </span>
                  <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]">
                    Lessons That Feel Like Real Communication
                  </h3>
                </div>

                <p className="mt-6 max-w-[36rem] text-[1rem] leading-[var(--lh-base)] text-[var(--foreground-muted)]">
                  Aurelius English lessons are practical, engaging, and confidence-focused.
                  Students speak, debate, explain ideas, build vocabulary, and improve fluency
                  through guided conversation — not passive grammar drills.
                </p>

                <ul className="mt-6 grid gap-3">
                  {teachingHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[rgba(7,7,7,0.32)] px-4 py-3 text-[0.95rem] text-[var(--foreground)]"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className={`${panelClass} px-6 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8`}>
                <div className="max-w-2xl">
                  <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                    03
                  </span>
                  <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]">
                    Results / Trust
                  </h3>
                </div>

                <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                  {resultsStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[rgba(7,7,7,0.32)] p-4"
                    >
                      <dd className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[var(--tracking-display)] text-[var(--foreground)]">
                        {stat.value}
                      </dd>
                      <dt className="mt-3 text-[0.8rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-muted)]">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-sm uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                  Students from multiple international backgrounds
                </p>
              </article>
            </div>

            <article className={`${panelClass} px-6 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8`}>
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div className="max-w-xl">
                  <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                    04
                  </span>
                  <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]">
                    Founded by an expert
                  </h3>
                </div>

                <div className="max-w-3xl">
                  <p className="text-[1rem] leading-[var(--lh-base)] text-[var(--foreground-muted)]">
                    Background in economics, translation, IELTS 8.0, and years of international
                    communication experience. Aurelius English is built on structure, clarity,
                    and proven results.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
