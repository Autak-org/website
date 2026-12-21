"use client";

import { useState } from "react";
import { Rule } from "@/components/ui/section";
import { ArrowRight } from "@/components/icons";
import { site } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/de";

type MembersCopy = Dictionary["pages"]["members"];
type MeetingDay = keyof MembersCopy["signupDates"];
type MeetingMode = keyof MembersCopy["signupModes"];

/**
 * Sign-up for the weekly team meeting. Like the contact form, it composes a
 * message for the visitor's mail client, because the association has no mail
 * backend.
 */
export function MeetingSignupForm({
  copy,
  requiredHint,
}: {
  copy: MembersCopy;
  requiredHint: string;
}) {
  const [name, setName] = useState("");
  const [day, setDay] = useState<MeetingDay>("monday");
  const [mode, setMode] = useState<MeetingMode>("online");
  const [note, setNote] = useState("");

  const body = [
    `${copy.signupDateLabel} ${copy.signupDates[day]}`,
    `${copy.signupModeLabel} ${copy.signupModes[mode]}`,
    note ? `\n${copy.signupNoteLabel}\n${note}` : null,
    "",
    `— ${name}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const href =
    `mailto:${site.email}?subject=${encodeURIComponent(copy.signupSubject)}` +
    `&body=${encodeURIComponent(body)}`;

  return (
    <form
      className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = href;
      }}
    >
      <h2 className="text-xl font-bold text-ink-900">{copy.signupTitle}</h2>
      <Rule className="mt-5" />
      <p className="mt-5 text-sm leading-relaxed text-ink-600">
        {copy.signupIntro}
      </p>
      <p className="mt-3 text-sm text-ink-600">{requiredHint}</p>

      <div className="mt-7 grid gap-6">
        <div>
          <label htmlFor="signup-name" className={labelClass}>
            {copy.signupNameLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="signup-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Choice
            name="signup-day"
            legend={copy.signupDateLabel}
            options={copy.signupDates}
            value={day}
            onChange={setDay}
          />
          <Choice
            name="signup-mode"
            legend={copy.signupModeLabel}
            options={copy.signupModes}
            value={mode}
            onChange={setMode}
          />
        </div>

        <div>
          <label htmlFor="signup-note" className={labelClass}>
            {copy.signupNoteLabel} ({copy.signupOptional})
          </label>
          <textarea
            id="signup-note"
            rows={4}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className={`${inputClass} min-h-24`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:w-auto"
      >
        {copy.signupSubmit}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

const labelClass =
  "text-xs font-semibold tracking-[0.16em] text-ink-600 uppercase";

const inputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-ink-500 bg-white px-4 py-3 text-base text-ink-900 transition-colors focus:border-brand-600";

/** A group of radio buttons with a visible legend. */
function Choice<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-3 grid gap-2">
        {(Object.entries(options) as [T, string][]).map(([key, label]) => (
          <label
            key={key}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-ink-500 px-4 py-2 text-sm font-medium text-ink-900 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50"
          >
            <input
              type="radio"
              name={name}
              value={key}
              checked={value === key}
              onChange={() => onChange(key)}
              className="h-5 w-5 shrink-0 accent-brand-600"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
