import { Fragment } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Rule, Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { Frame } from "@/components/ui/frame";
import { Download } from "@/components/icons";
import { RichText } from "@/components/ui/rich-text";
import { documentTexts } from "@/content/document-texts";
import { DocumentText } from "@/components/ui/document-text";
import { legalContent, type LegalBlock } from "@/content/legal.generated";
import { accessibilityStatement } from "@/content/accessibility-statement";
import { getDictionary, htmlLang, isLocale, locales, plainLocale } from "@/i18n";
import { legalSlugs, routes, type LegalSlug } from "@/lib/routes";

type LegalParams = { params: Promise<{ locale: string; slug: string }> };

// The texts from the old site plus the hand-written accessibility statement.
const documents: Record<LegalSlug, Record<"de" | "en", readonly LegalBlock[]>> =
  { ...legalContent, accessibility: accessibilityStatement };

// "1 Name and seat …": a numbered clause title from the statutes.
const CLAUSE = /^\d+\s/;

/** Consecutive list items that are not clause titles form one bulleted list. */
function groupBlocks(blocks: readonly LegalBlock[]) {
  const groups: (LegalBlock | LegalBlock[])[] = [];
  for (const block of blocks) {
    const isItem = block.type === "li" && !CLAUSE.test(block.text);
    const previous = groups[groups.length - 1];
    if (isItem && Array.isArray(previous)) previous.push(block);
    else groups.push(isItem ? [block] : block);
  }
  return groups;
}

function isLegalSlug(value: string): value is LegalSlug {
  return (legalSlugs as readonly string[]).includes(value);
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    legalSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: LegalParams): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isLegalSlug(slug)) return {};

  const { pages } = getDictionary(locale);
  return { title: pages.legal[slug], description: pages.legal.intro[slug] };
}

export default async function LegalPage({ params }: LegalParams) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isLegalSlug(slug)) notFound();

  const dictionary = getDictionary(locale);
  const { pages, nav } = dictionary;

  // Only German and English exist as source documents; other locales read the
  // English text, because a machine translation of a legal document would be
  // misleading. Plain German reads the standard German text with a note: a
  // simplified version would not be legally binding.
  const plain = locale === plainLocale;
  const source = plain ? "de" : locale;
  const document: readonly LegalBlock[] =
    documents[slug][source as "de" | "en"] ?? documents[slug].en;
  // Tells screen readers to switch to English on e.g. the Arabic page
  // (WCAG 3.1.2).
  const foreign = source !== "de" && source !== "en";

  return (
    <>
      <PageHero
        eyebrow={pages.legal.eyebrow}
        title={pages.legal[slug]}
        intro={pages.legal.intro[slug]}
        image="/images/media/aachen-crest.jpg"
        imageAlt=""
        compact
        breadcrumbs={[
          { label: nav.home, href: routes.home(locale) },
          { label: pages.legal[slug] },
        ]}
        breadcrumbLabel={dictionary.a11y.breadcrumb}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_260px] lg:gap-16">
          <Frame className="prose-legal p-5 sm:p-10">
            <div lang={foreign ? "en" : undefined} dir={foreign ? "ltr" : undefined}>
              {plain ? (
                <p className="rounded-xl border-2 border-ink-900 bg-ink-50 p-4 font-semibold">
                  {dictionary.plain.onlyStandard}
                </p>
              ) : null}
              {groupBlocks(document).map((block, index) => {
                if (Array.isArray(block)) {
                  return (
                    <ul key={`ul-${index}`}>
                      {block.map((item, position) => (
                        <li key={position}>
                          <RichText text={item.text} />
                        </li>
                      ))}
                    </ul>
                  );
                }

                const key = `${block.type}-${index}`;

                if (block.type === "h2") {
                  return <h2 key={key}>{block.text}</h2>;
                }
                // The source marks section titles as h3, but they sit right
                // below the page's h1, so they are rendered as h2 (WCAG 1.3.1).
                if (block.type === "h3") {
                  return <h2 key={key}>{block.text}</h2>;
                }
                // Numbered clause titles look like headings, so they are
                // headings for screen readers too (WCAG 1.3.1).
                if (block.type === "li") {
                  return (
                    <h2 key={key} className="clause">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "link" && block.href) {
                  return (
                    <Fragment key={key}>
                      <a
                        href={block.href}
                        className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-900 no-underline transition-colors hover:border-brand-500 hover:text-brand-600"
                      >
                        <Download className="h-4 w-4" />
                        {block.text} (PDF{documentTexts[block.href] ? `, ${documentTexts[block.href].size}` : ""})
                      </a>
                      <DocumentText
                        href={block.href}
                        label={dictionary.a11y.documentText}
                        labelLang={htmlLang[locale]}
                      />
                    </Fragment>
                  );
                }
                return (
                  <p key={key}>
                    <RichText text={block.text} />
                  </p>
                );
              })}
            </div>
          </Frame>

          <aside className="lg:sticky lg:top-32 lg:h-fit">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-ink-500 uppercase">
              {pages.legal.otherDocuments}
            </h2>
            <Rule className="mt-4" />
            <ul className="mt-4 space-y-1">
              {legalSlugs
                .filter((item) => item !== slug)
                .map((item) => (
                  <li key={item}>
                    <Link
                      href={routes.legal(locale, item)}
                      className="block rounded-xl px-4 py-3 font-medium text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-600"
                    >
                      {pages.legal[item]}
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
