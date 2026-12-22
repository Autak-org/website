import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { positions } from "@/content/positions";
import { projects } from "@/content/projects";
import { stories } from "@/content/stories";
import { resolvePage, type LocaleParams } from "@/lib/page";
import { getDictionary, isLocale, t } from "@/i18n";
import { legalSlugs, routes } from "@/lib/routes";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { pages } = getDictionary(locale);
  return { title: pages.sitemap.title, description: pages.sitemap.intro };
}

/**
 * Lists every page, as a second way to find content besides the menu
 * (WCAG 2.4.5). Projects, tasks and stories appear automatically; a new
 * fixed page has to be added to `groups` by hand.
 */
export default async function SitemapPage({ params }: LocaleParams) {
  const { locale, dictionary } = await resolvePage(params);
  const { pages, nav, audiences, footer } = dictionary;

  const groups = [
    {
      title: footer.sitemap,
      links: [
        { href: routes.home(locale), label: nav.home },
        { href: routes.about(locale), label: nav.about },
        { href: routes.projects(locale), label: nav.projects },
        { href: routes.news(locale), label: nav.news },
        { href: routes.positions(locale), label: nav.positions },
        { href: routes.shop(locale), label: nav.shop },
        { href: routes.contact(locale), label: nav.contact },
      ],
    },
    {
      title: footer.audiences,
      links: [
        { href: routes.partners(locale), label: audiences.partners.name },
        { href: routes.users(locale), label: audiences.users.name },
        { href: routes.members(locale), label: audiences.members.name },
      ],
    },
    {
      title: nav.projects,
      links: projects.map((project) => ({
        href: routes.project(locale, project.slug),
        label: t(project.name, locale),
      })),
    },
    {
      title: nav.positions,
      links: positions.map((position) => ({
        href: routes.position(locale, position.id),
        label: t(position.title, locale),
      })),
    },
    {
      title: pages.stories.reportagesTitle,
      links: stories.map((story) => ({
        href: routes.story(locale, story.slug),
        label: t(story.title, locale),
      })),
    },
    {
      title: footer.legal,
      links: legalSlugs.map((slug) => ({
        href: routes.legal(locale, slug),
        label: pages.legal[slug],
      })),
    },
  ].filter((group) => group.links.length > 0);

  return (
    <>
      <PageHero
        title={pages.sitemap.title}
        intro={pages.sitemap.intro}
        image="/images/media/aachen-crest.jpg"
        imageAlt=""
        compact
        breadcrumbs={[
          { label: nav.home, href: routes.home(locale) },
          { label: pages.sitemap.title },
        ]}
        breadcrumbLabel={dictionary.a11y.breadcrumb}
      />

      <Section>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="text-xl font-bold text-ink-900">{group.title}</h2>
              <ul className="mt-4 space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center font-medium text-brand-600 underline underline-offset-4 hover:text-brand-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
