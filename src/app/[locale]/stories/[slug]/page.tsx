import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Rule, Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { Frame, FrameImage } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { RichText } from "@/components/ui/rich-text";
import { formatDate } from "@/components/news-card";
import { stories, storyBySlug } from "@/content/stories";
import { projectBySlug } from "@/content/projects";
import { getDictionary, isLocale, locales, t } from "@/i18n";
import { routes } from "@/lib/routes";

type StoryParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    stories.map((story) => ({ locale, slug: story.slug })),
  );
}

export async function generateMetadata({
  params,
}: StoryParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const story = storyBySlug(slug);
  if (!isLocale(locale) || !story) return {};
  return {
    title: t(story.title, locale),
    description: t(story.intro, locale),
    openGraph: { images: [story.cover] },
  };
}

/**
 * A reportage or a portrait: photo-and-text sections like on a project page.
 * Reportages belong to the news, portraits to the page for members.
 */
export default async function StoryPage({ params }: StoryParams) {
  const { locale, slug } = await params;
  const story = storyBySlug(slug);
  if (!isLocale(locale) || !story) notFound();

  const dictionary = getDictionary(locale);
  const { nav, a11y, pages } = dictionary;
  const copy = pages.stories;
  const title = t(story.title, locale);
  const project = story.project ? projectBySlug(story.project) : undefined;

  const parent =
    story.kind === "portrait"
      ? {
          label: dictionary.audiences.members.name,
          href: routes.members(locale),
          back: copy.backToMembers,
        }
      : { label: nav.news, href: routes.news(locale), back: copy.backToNews };

  return (
    <>
      <PageHero
        eyebrow={`${copy.kinds[story.kind]} · ${formatDate(story.date, locale)}`}
        title={title}
        intro={t(story.intro, locale)}
        image={story.cover}
        imageAlt={t(story.coverAlt, locale)}
        breadcrumbs={[
          { label: nav.home, href: routes.home(locale) },
          { label: parent.label, href: parent.href },
          { label: title },
        ]}
        breadcrumbLabel={a11y.breadcrumb}
      />

      {story.member ? (
        <Section>
          <Frame className="flex max-w-xl items-center gap-5 p-5 sm:p-6">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-ink-100">
              <Image
                src={story.member.photo}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">
                {copy.portraitOf}
              </p>
              <p className="mt-1 text-lg leading-tight font-bold text-ink-900">
                {story.member.name}
              </p>
              {story.member.role ? (
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">
                  {t(story.member.role, locale)}
                </p>
              ) : null}
            </div>
          </Frame>
        </Section>
      ) : null}

      {story.sections.map((section, position) => (
        <Section
          key={section.id}
          id={section.id}
          tone={position % 2 === 0 ? "muted" : "light"}
          divide
        >
          <Reveal>
            <div
              className={
                section.image
                  ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                  : "max-w-3xl"
              }
            >
              <div className={position % 2 === 1 ? "lg:order-2" : undefined}>
                <h2 className="text-[length:var(--text-display-sm)] leading-tight font-bold text-ink-900">
                  {t(section.title, locale)}
                </h2>
                <Rule className="mt-6" />
                <p className="mt-6 leading-relaxed whitespace-pre-line text-ink-600">
                  <RichText text={t(section.body, locale)} />
                </p>
              </div>

              {section.image ? (
                <FrameImage
                  src={section.image}
                  alt={section.imageAlt ? t(section.imageAlt, locale) : ""}
                  ratio="4/3"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={position % 2 === 1 ? "lg:order-1" : undefined}
                />
              ) : null}
            </div>
          </Reveal>
        </Section>
      ))}

      <Section divide>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={parent.href} variant="secondary">
            {parent.back}
          </ButtonLink>
          {project ? (
            <ButtonLink href={routes.project(locale, project.slug)} variant="ghost" arrow>
              {pages.news.toProject}: {t(project.name, locale)}
            </ButtonLink>
          ) : null}
        </div>
      </Section>
    </>
  );
}
