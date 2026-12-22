"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Rule } from "@/components/ui/section";
import { ArrowRight } from "@/components/icons";
import { site } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/de";

type FieldId = "name" | "email" | "motivation" | "cv";

const maxCvBytes = 5 * 1024 * 1024;
const cvTypes = [".pdf", ".doc", ".docx"];

/**
 * Application for one open task. The task is filled in from the page, so
 * nobody has to type which position they mean.
 *
 * Sending is not connected yet (see `site.applicationEndpoint`). The form
 * already validates like the real thing, so connecting a service later only
 * means replacing `send()`.
 */
export function ApplicationForm({
  dictionary,
  position,
  privacyHref,
}: {
  dictionary: Dictionary;
  /** Title of the task, shown read-only and sent along. */
  position: string;
  privacyHref: string;
}) {
  const copy = dictionary.pages.application;
  const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const connected = site.applicationEndpoint !== null;

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const found: Partial<Record<FieldId, string>> = {};

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const motivation = String(data.get("motivation") ?? "").trim();
    const cv = data.get("cv");

    if (!name) found.name = copy.errors.name;
    if (!email) found.email = copy.errors.email;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      found.email = copy.errors.emailFormat;
    }
    if (!motivation) found.motivation = copy.errors.motivation;
    if (cv instanceof File && cv.size > 0) {
      const lower = cv.name.toLowerCase();
      if (!cvTypes.some((type) => lower.endsWith(type))) {
        found.cv = copy.errors.cvType;
      } else if (cv.size > maxCvBytes) {
        found.cv = copy.errors.cvSize;
      }
    }

    return found;
  }

  return (
    <form
      noValidate
      className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const found = validate(event.currentTarget);
        setErrors(found);
        setSent(false);

        if (Object.keys(found).length > 0) {
          // Move focus to the list of problems so screen readers hear it.
          requestAnimationFrame(() => summaryRef.current?.focus());
          return;
        }

        // TODO: POST the FormData to site.applicationEndpoint once a sending
        // service is connected, then show a real confirmation.
        setSent(true);
      }}
    >
      <h2 className="text-xl font-bold text-ink-900">{copy.title}</h2>
      <Rule className="mt-5" />
      <p className="mt-5 text-sm leading-relaxed text-ink-600">{copy.intro}</p>

      {!connected ? (
        <p className="mt-5 rounded-xl border-2 border-ink-900 bg-ink-50 p-4 text-sm leading-relaxed text-ink-900">
          {copy.notConnected}
        </p>
      ) : null}

      <p className="mt-5 text-sm text-ink-600">{copy.requiredHint}</p>

      {Object.keys(errors).length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          className="mt-5 rounded-xl border-2 border-brand-700 bg-brand-50 p-4 text-sm text-ink-900"
        >
          <p className="font-semibold">{copy.errorSummary}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {(Object.entries(errors) as [FieldId, string][]).map(([id, message]) => (
              <li key={id}>
                <a href={`#application-${id}`} className="underline underline-offset-2">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-7 grid gap-5">
        <div>
          <label htmlFor="application-position" className={labelClass}>
            {copy.positionLabel}
          </label>
          <input
            id="application-position"
            name="position"
            type="text"
            readOnly
            value={position}
            className={`${inputClass} bg-ink-50`}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
          <TextField
            id="name"
            label={copy.nameLabel}
            required
            autoComplete="name"
            error={errors.name}
          />
          <TextField
            id="email"
            label={copy.emailLabel}
            type="email"
            required
            autoComplete="email"
            error={errors.email}
          />
          <TextField
            id="phone"
            label={copy.phoneLabel}
            optionalLabel={copy.optional}
            type="tel"
            autoComplete="tel"
          />
        </div>

        <div>
          <label htmlFor="application-motivation" className={labelClass}>
            {copy.motivationLabel} <span aria-hidden="true">*</span>
          </label>
          <p id="application-motivation-hint" className="mt-1 text-sm text-ink-600">
            {copy.motivationHint}
          </p>
          <textarea
            id="application-motivation"
            name="motivation"
            rows={6}
            required
            aria-invalid={errors.motivation ? true : undefined}
            aria-describedby={describedBy("motivation", errors.motivation, true)}
            className={`${inputClass} min-h-32`}
          />
          <FieldError id="motivation" message={errors.motivation} />
        </div>

        <div>
          <label htmlFor="application-cv" className={labelClass}>
            {copy.cvLabel} ({copy.optional})
          </label>
          <p id="application-cv-hint" className="mt-1 text-sm text-ink-600">
            {copy.cvHint}
          </p>
          <input
            id="application-cv"
            name="cv"
            type="file"
            accept={cvTypes.join(",")}
            aria-invalid={errors.cv ? true : undefined}
            aria-describedby={describedBy("cv", errors.cv, true)}
            className="mt-2 block min-h-11 w-full rounded-xl border border-ink-500 bg-white px-4 py-2.5 text-base text-ink-900 file:mr-4 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700"
          />
          <FieldError id="cv" message={errors.cv} />
        </div>

      </div>

      {/* No consent checkbox: processing an application needs no consent
          (Art. 6 (1) (b) GDPR), so a note with a link is enough. */}
      <p className="mt-7 text-sm leading-relaxed text-ink-700">
        {copy.privacyHint}{" "}
        <Link
          href={privacyHref}
          className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700"
        >
          {copy.privacyLink}
        </Link>
        .
      </p>

      <button
        type="submit"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:w-auto"
      >
        {copy.submit}
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Always in the page, so screen readers announce the change (WCAG 4.1.3). */}
      <div role="status">
        {sent ? (
          <p className="mt-5 text-sm leading-relaxed text-ink-900">{copy.sent}</p>
        ) : null}
      </div>
    </form>
  );
}

const labelClass =
  "text-xs font-semibold tracking-[0.16em] text-ink-600 uppercase";

const inputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-ink-500 bg-white px-4 py-3 text-base text-ink-900 transition-colors focus:border-brand-600 aria-[invalid=true]:border-brand-700";

function describedBy(id: FieldId, error: string | undefined, hint = false) {
  const ids = [
    hint ? `application-${id}-hint` : null,
    error ? `application-${id}-error` : null,
  ].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

function TextField({
  id,
  label,
  type = "text",
  required = false,
  optionalLabel,
  autoComplete,
  error,
}: {
  id: "name" | "email" | "phone";
  label: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  optionalLabel?: string;
  autoComplete: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={`application-${id}`} className={labelClass}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
        {optionalLabel ? ` (${optionalLabel})` : null}
      </label>
      <input
        id={`application-${id}`}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `application-${id}-error` : undefined}
        className={inputClass}
      />
      {id !== "phone" ? <FieldError id={id} message={error} /> : null}
    </div>
  );
}

function FieldError({ id, message }: { id: FieldId; message?: string }) {
  if (!message) return null;
  return (
    <p id={`application-${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-brand-700">
      <span aria-hidden="true">!</span>
      {message}
    </p>
  );
}
