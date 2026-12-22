import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { Frame } from "@/components/ui/frame";
import { ButtonLink } from "@/components/ui/button";
import { PositionFacts } from "@/components/position-card";
import { ApplicationForm } from "@/components/application-form";
import { positionById, positions } from "@/content/positions";
import { getDictionary, isLocale, locales, t } from "@/i18n";
import { routes } from "@/lib/routes";

type PositionParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    positions.map((position) => ({ locale, slug: position.id })),
  );
}

export async function generateMetadata({
  params,
}: PositionParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const position = positionById(slug);
  if (!isLocale(locale) || !position) return {};
  return {
    title: t(position.title, locale),
    description: t(position.task, locale),
  };
}

/** One open task: its profile next to the application form. */
export default async function PositionPage({ params }: PositionParams) {
  const { locale, slug } = await params;
  const position = positionById(slug);
  if (!isLocale(locale) || !position) notFound();

  const dictionary = getDictionary(locale);
  const { pages, nav } = dictionary;
  const copy = pages.positions;
  const title = t(position.title, locale);

  return (
    <>
      <PageHero
        eyebrow={copy.kinds[position.kind]}
        title={title}
        intro={t(position.task, locale)}
        image="/images/media/learning-workshop.jpg"
        imageAlt=""
        breadcrumbs={[
          { label: nav.home, href: routes.home(locale) },
          { label: nav.positions, href: routes.positions(locale) },
          { label: title },
        ]}
        breadcrumbLabel={dictionary.a11y.breadcrumb}
      />

      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <Frame className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-ink-900">
              {copy.profileTitle}
            </h2>
            <PositionFacts
              position={position}
              locale={locale}
              dictionary={dictionary}
              className="mt-6"
            />
          </Frame>

          <ApplicationForm
            dictionary={dictionary}
            position={title}
            privacyHref={routes.legal(locale, "privacy")}
          />
        </div>

        <div className="mt-12">
          <ButtonLink href={routes.positions(locale)} variant="ghost">
            {copy.backToList}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
