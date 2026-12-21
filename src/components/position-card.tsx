import Image from "next/image";
import { Rule } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { t, type Dictionary, type Locale } from "@/i18n";
import type { Position } from "@/content/positions";
import { routes } from "@/lib/routes";

export function PositionCard({
  position,
  locale,
  dictionary,
}: {
  position: Position;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const copy = dictionary.pages.positions;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 sm:p-8">
      <p className="inline-flex w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
        {copy.kinds[position.kind]}
      </p>

      <h3 className="mt-5 text-xl leading-snug font-bold text-ink-900">
        {t(position.title, locale)}
      </h3>

      <Rule className="mt-5" />

      <PositionFacts
        position={position}
        locale={locale}
        dictionary={dictionary}
        className="mt-5"
      />

      <div className="mt-auto pt-7">
        <ButtonLink href={routes.position(locale, position.id)} arrow>
          {copy.applyCta}
          <span className="sr-only">: {t(position.title, locale)}</span>
        </ButtonLink>
      </div>
    </article>
  );
}

/**
 * The profile of an open task: what, how long, what you need and whom to ask.
 * Used on the cards and on each task's own page.
 */
export function PositionFacts({
  position,
  locale,
  dictionary,
  className,
}: {
  position: Position;
  locale: Locale;
  dictionary: Dictionary;
  className?: string;
}) {
  const copy = dictionary.pages.positions;
  const value = (text: Position["effort"]) =>
    text ? t(text, locale) : copy.byArrangement;

  return (
    <dl className={`space-y-5 text-sm ${className ?? ""}`}>
      <Row label={copy.fieldLabel} value={t(position.field, locale)} />
      <Row label={copy.taskLabel} value={t(position.task, locale)} />
      <Row label={copy.learnLabel} value={t(position.learn, locale)} />
      <Row label={copy.effortLabel} value={value(position.effort)} />
      <Row label={copy.periodLabel} value={value(position.period)} />
      {position.skills ? (
        <Row label={copy.skillsLabel} value={t(position.skills, locale)} />
      ) : null}
      {position.contact ? (
        <div>
          <dt className={labelClass}>{copy.contactLabel}</dt>
          <dd className="mt-2 flex items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-ink-100">
              <Image
                src={position.contact.photo}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="block font-semibold text-ink-900">
                {position.contact.name}
              </span>
              {position.contact.role ? (
                <span className="block text-ink-600">
                  {t(position.contact.role, locale)}
                </span>
              ) : null}
            </span>
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

const labelClass = "text-xs font-semibold tracking-[0.16em] text-ink-600 uppercase";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className={labelClass}>{label}</dt>
      <dd className="mt-1.5 leading-relaxed text-ink-700">{value}</dd>
    </div>
  );
}
