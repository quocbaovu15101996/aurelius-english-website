import { additionalPrograms } from "@/data/programs";

export function AdditionalProgramsSection() {
  return (
    <section aria-labelledby="additional-programs-title">
      <div className="surface-panel relative overflow-hidden px-6 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[-4rem] top-[-5rem] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.1),transparent_72%)] blur-3xl" />
          <div className="absolute right-[-5rem] bottom-[-6rem] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.04),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.2),transparent)]" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="eyebrow">Secondary directions</span>
            <div className="fine-divider flex-1" />
          </div>

          <div className="mt-7 max-w-3xl">
            <h2
              id="additional-programs-title"
              className="max-w-[11ch] text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              Additional Programs
            </h2>

            <p className="mt-4 max-w-2xl text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)] sm:text-[1rem]">
              A lighter set of program directions for learners who want a more specific path,
              without the visual weight of the featured course cards.
            </p>
          </div>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {additionalPrograms.map((program, index) => (
              <li
                key={program.title}
                className="group rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[rgba(255,255,255,0.03)]"
              >
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px flex-1 bg-[linear-gradient(90deg,rgba(255,255,255,0.1),transparent)]" />
                </div>

                <h3 className="mt-4 text-[1rem] font-medium leading-[var(--lh-tight)] tracking-[var(--tracking-tight)] text-[var(--foreground)] sm:text-[1.05rem]">
                  {program.title}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
