import { Accordion } from "@/components/ui/accordion";
import { faqItems } from "@/data/site-content";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="anchor-target">
      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute right-[-5rem] top-[-5rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.1),transparent_72%)] blur-3xl" />
          <div className="absolute left-[-4rem] bottom-[-6rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.22),transparent)]" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="eyebrow">06</span>
            <div className="fine-divider flex-1" />
          </div>

          <div className="mt-8 max-w-3xl">
            <h2
              id="faq-title"
              className="max-w-[8ch] text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
            >
              FAQ
            </h2>
          </div>

          <div className="mt-8">
            <Accordion items={faqItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
