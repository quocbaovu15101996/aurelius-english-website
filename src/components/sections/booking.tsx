"use client";

import { useState } from "react";

import { telegramAction } from "@/data/navigation";

const levelOptions = ["A1", "A2", "B1", "B2", "C1", "Not sure"] as const;

const goalOptions = [
  "Speaking confidence",
  "Work / Business",
  "IELTS",
  "General improvement",
] as const;

type BookingFormState = {
  fullName: string;
  currentEnglishLevel: string;
  mainGoal: string;
  preferredFormat: "1-to-1";
  telegram: string;
  message: string;
};

type BookingErrorState = Partial<Record<"fullName" | "currentEnglishLevel" | "mainGoal" | "telegram", string>>;

const defaultFormState: BookingFormState = {
  fullName: "",
  currentEnglishLevel: "",
  mainGoal: "",
  preferredFormat: "1-to-1",
  telegram: "",
  message: "",
};

const fieldShellClass =
  "rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] px-4 py-3 text-[0.98rem] text-[var(--foreground)] transition duration-200 placeholder:text-[var(--foreground-soft)] hover:border-[var(--border-strong)] focus:border-[var(--accent-border)] focus:bg-[rgba(255,255,255,0.035)] focus:outline-none";

function getOptionCardClass(isSelected: boolean) {
  return [
    "group flex min-h-16 cursor-pointer items-center rounded-[var(--radius-md)] border px-4 py-3 text-left transition duration-200",
    isSelected
      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      : "border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] text-[var(--foreground-muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]",
  ].join(" ");
}

export function BookingSection() {
  const [form, setForm] = useState<BookingFormState>(defaultFormState);
  const [errors, setErrors] = useState<BookingErrorState>({});
  const [successName, setSuccessName] = useState("");

  const updateField = <Key extends keyof BookingFormState>(key: Key, value: BookingFormState[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) {
        return current;
      }

      const next = { ...current };
      delete next[key as keyof BookingErrorState];
      return next;
    });
    setSuccessName("");
  };

  const validateForm = () => {
    const nextErrors: BookingErrorState = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full Name is required.";
    }

    if (!form.currentEnglishLevel) {
      nextErrors.currentEnglishLevel = "Choose a current English level.";
    }

    if (!form.mainGoal) {
      nextErrors.mainGoal = "Choose your main goal.";
    }

    if (!form.telegram.trim()) {
      nextErrors.telegram = "Telegram Username or Phone Number is required.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessName("");
      return;
    }

    setErrors({});
    setSuccessName(form.fullName.trim());
  };

  return (
    <section id="booking" aria-labelledby="booking-title" className="anchor-target">
      <div className="surface-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute right-[-5rem] top-[-5rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.14),transparent_72%)] blur-3xl" />
          <div className="absolute left-[-4rem] bottom-[-6rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,162,92,0.28),transparent)]" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="eyebrow">07</span>
            <div className="fine-divider flex-1" />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:gap-8">
            <div className="space-y-6">
              <div className="max-w-3xl">
                <h2
                  id="booking-title"
                  className="max-w-[11ch] text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[var(--lh-tight)] tracking-[var(--tracking-display)]"
                >
                  Book a Trial Lesson
                </h2>

                <p className="mt-4 max-w-2xl text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)] sm:text-[1rem]">
                  Get your level checked, receive a personalized recommendation, and start
                  improving your English with a program built for real progress.
                </p>
              </div>

              {successName ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-[var(--radius-lg)] border border-[var(--accent-border)] bg-[linear-gradient(180deg,rgba(201,162,92,0.14),rgba(201,162,92,0.05))] px-5 py-4 shadow-[var(--shadow-panel)]"
                >
                  <p className="eyebrow text-[0.68rem] text-[var(--accent)]">Application received</p>
                  <p className="mt-2 max-w-2xl text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground)]">
                    Thanks, {successName}. Your trial request is ready and the next step is to
                    continue the conversation on Telegram.
                  </p>
                </div>
              ) : null}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[rgba(7,7,7,0.42)] p-5 shadow-[var(--shadow-panel)] sm:p-6 lg:p-7"
              >
                <div className="grid gap-5">
                  <label className="grid gap-2">
                    <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(event) => updateField("fullName", event.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      className={fieldShellClass}
                    />
                    {errors.fullName ? (
                      <span className="text-[0.8rem] text-[var(--foreground-muted)]">
                        {errors.fullName}
                      </span>
                    ) : null}
                  </label>

                  <fieldset className="space-y-3">
                    <legend className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Current English Level
                    </legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {levelOptions.map((option) => {
                        const isSelected = form.currentEnglishLevel === option;

                        return (
                          <label key={option} className={getOptionCardClass(isSelected)}>
                            <input
                              type="radio"
                              name="currentEnglishLevel"
                              value={option}
                              checked={isSelected}
                              onChange={() => updateField("currentEnglishLevel", option)}
                              className="sr-only"
                            />
                            <span className="text-[0.95rem] font-medium tracking-[var(--tracking-tight)]">
                              {option}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.currentEnglishLevel ? (
                      <p className="text-[0.8rem] text-[var(--foreground-muted)]">
                        {errors.currentEnglishLevel}
                      </p>
                    ) : null}
                  </fieldset>

                  <fieldset className="space-y-3">
                    <legend className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Main Goal
                    </legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {goalOptions.map((option) => {
                        const isSelected = form.mainGoal === option;

                        return (
                          <label key={option} className={getOptionCardClass(isSelected)}>
                            <input
                              type="radio"
                              name="mainGoal"
                              value={option}
                              checked={isSelected}
                              onChange={() => updateField("mainGoal", option)}
                              className="sr-only"
                            />
                            <span className="text-[0.95rem] font-medium tracking-[var(--tracking-tight)]">
                              {option}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.mainGoal ? (
                      <p className="text-[0.8rem] text-[var(--foreground-muted)]">
                        {errors.mainGoal}
                      </p>
                    ) : null}
                  </fieldset>

                  <fieldset className="space-y-3">
                    <legend className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Preferred Format
                    </legend>
                    <input type="hidden" name="preferredFormat" value={form.preferredFormat} />
                    <div className="rounded-[var(--radius-md)] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-[0.95rem] font-medium text-[var(--foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      1-to-1
                    </div>
                    <p className="text-[0.8rem] text-[var(--foreground-muted)]">
                      Only available format.
                    </p>
                  </fieldset>

                  <label className="grid gap-2">
                    <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Telegram Username or Phone Number
                    </span>
                    <input
                      type="text"
                      name="telegram"
                      autoComplete="tel"
                      value={form.telegram}
                      onChange={(event) => updateField("telegram", event.target.value)}
                      aria-invalid={Boolean(errors.telegram)}
                      className={fieldShellClass}
                    />
                    {errors.telegram ? (
                      <span className="text-[0.8rem] text-[var(--foreground-muted)]">
                        {errors.telegram}
                      </span>
                    ) : null}
                  </label>

                  <label className="grid gap-2">
                    <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                      Message (optional)
                    </span>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      className={`${fieldShellClass} min-h-36 resize-y`}
                    />
                  </label>

                  <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground-soft)]">
                      Premium academy application · no backend submission yet
                    </p>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-full border border-[var(--accent-border)] bg-[linear-gradient(180deg,rgba(201,162,92,0.22),rgba(201,162,92,0.1))] px-5 py-3 text-[0.75rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition duration-200 hover:border-[var(--accent)] hover:bg-[linear-gradient(180deg,rgba(201,162,92,0.3),rgba(201,162,92,0.14))]"
                    >
                      Request a Trial Lesson
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <aside className="space-y-4 lg:pt-16">
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[rgba(7,7,7,0.42)] p-6 shadow-[var(--shadow-panel)]">
                <span className="eyebrow text-[0.68rem] text-[var(--foreground-soft)]">
                  Telegram shortcut
                </span>

                <p className="mt-4 text-[1.05rem] leading-[var(--lh-base)] text-[var(--foreground)]">
                  Or message directly on Telegram.
                </p>

                <p className="mt-3 max-w-sm text-[0.98rem] leading-[var(--lh-base)] text-[var(--foreground-muted)]">
                  Send the word: “ENGLISH” and you’ll receive the next available time slots.
                </p>

                <a
                  href={telegramAction.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 text-[0.72rem] uppercase tracking-[var(--tracking-wide)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)]"
                >
                  Telegram
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
