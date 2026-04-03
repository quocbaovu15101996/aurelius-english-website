'use client';

import { useId, useRef, useState } from "react";

export type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusItem = (index: number) => {
    buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (items.length < 2) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusItem((index + 1) % items.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusItem((index - 1 + items.length) % items.length);
        break;
      case "Home":
        event.preventDefault();
        focusItem(0);
        break;
      case "End":
        event.preventDefault();
        focusItem(items.length - 1);
        break;
    }
  };

  return (
    <div className={className}>
      <div className="grid gap-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const buttonId = `${baseId}-trigger-${index}`;
          const panelId = `${baseId}-panel-${index}`;

          return (
            <div
              key={item.question}
              className={`group overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] shadow-[var(--shadow-panel)] transition-colors duration-200 ${
                isOpen ? "border-[var(--accent-border)]" : ""
              }`}
            >
              <h3 className="m-0">
                <button
                  ref={(node) => {
                    buttonRefs.current[index] = node;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 sm:px-6 ${
                    isOpen
                      ? "bg-[rgba(201,162,92,0.06)]"
                      : "hover:bg-[rgba(255,255,255,0.02)]"
                  }`}
                >
                  <span className="pr-3 text-[1rem] font-medium leading-[var(--lh-tight)] tracking-[var(--tracking-tight)] text-[var(--foreground)] sm:text-[1.05rem]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] text-[var(--foreground-muted)] transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--foreground)]"
                        : "group-hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
              </h3>

              <section
                id={panelId}
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-[var(--border-subtle)] px-5 py-5 sm:px-6">
                    <p className="max-w-3xl text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)] sm:text-[1rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          );
        })}
      </div>
    </div>
  );
}
