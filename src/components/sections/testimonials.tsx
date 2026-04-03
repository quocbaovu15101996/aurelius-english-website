import { testimonials } from "@/data/site-content";

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-title" className="anchor-target">
      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute left-[-5rem] top-[-4rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.12),transparent_72%)] blur-3xl" />
          <div className="absolute right-[-4rem] bottom-[-5rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.24),transparent)]" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="eyebrow">05</span>
            <div className="fine-divider flex-1" />
          </div>

          <div className="mt-8 max-w-3xl">
            <h2
              id="testimonials-title"
              className="max-w-[12ch] text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              Student Success
            </h2>

            <p className="mt-4 max-w-2xl text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)] sm:text-[1rem]">
              Hear from real learners
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.label}
                className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6 shadow-[var(--shadow-panel)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-7"
              >
                <div aria-hidden="true" className="absolute inset-0">
                  <div className="absolute left-0 top-0 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.12),transparent_72%)] blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.08),transparent)]" />
                </div>

                <figure className="relative flex h-full flex-col gap-5">
                  <div className="h-px w-16 bg-[linear-gradient(90deg,rgba(201,162,92,0.45),transparent)]" />

                  <blockquote className="max-w-[30ch] text-[1.05rem] leading-[var(--lh-base)] text-[var(--foreground)] text-balance sm:max-w-none sm:text-[1.1rem]">
                    {testimonial.quote}
                  </blockquote>

                  <figcaption className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                    <span className="text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                      {testimonial.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--accent)]"
                    />
                  </figcaption>
                </figure>
              </article>
            ))}
          </div>

          <p className="mt-6 text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
            Leave room for future video testimonials.
          </p>
        </div>
      </div>
    </section>
  );
}
