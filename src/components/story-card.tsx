import Image from "next/image";
import Link from "next/link";
import { Rule } from "@/components/ui/section";
import { ArrowRight } from "@/components/icons";
import { formatDate } from "@/components/news-card";
import { t, type Dictionary, type Locale } from "@/i18n";
import type { Story } from "@/content/stories";
import { routes } from "@/lib/routes";

/** Preview of a reportage or a portrait; the title links to the full story. */
export function StoryCard({
  story,
  locale,
  dictionary,
  headingLevel: Heading = "h3",
}: {
  story: Story;
  locale: Locale;
  dictionary: Dictionary;
  /** h4 when the cards sit below an h3, as on the page for members. */
  headingLevel?: "h3" | "h4";
}) {
  const copy = dictionary.pages.stories;
  const href = routes.story(locale, story.slug);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-colors duration-300 hover:border-brand-500/70">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-200 bg-ink-100">
        <Image
          src={story.cover}
          alt={t(story.coverAlt, locale)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.14em] uppercase">
          <span className="text-brand-600">{copy.kinds[story.kind]}</span>
          <span aria-hidden="true" className="h-px w-6 bg-ink-300" />
          <time dateTime={story.date} className="text-ink-500 normal-case">
            {formatDate(story.date, locale)}
          </time>
        </p>

        <Heading className="mt-4 text-xl leading-snug font-bold text-ink-900">
          {t(story.title, locale)}
        </Heading>

        <Rule className="mt-4" />

        <p className="mt-4 leading-relaxed text-ink-600">{t(story.intro, locale)}</p>

        <p className="mt-auto pt-6 text-sm font-semibold">
          <Link
            href={href}
            className="inline-flex min-h-6 items-center gap-2 text-brand-600 hover:text-brand-700"
          >
            {copy.readMore}
            <span className="sr-only">: {t(story.title, locale)}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </div>
    </article>
  );
}
