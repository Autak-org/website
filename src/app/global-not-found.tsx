import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { ButtonLink } from "@/components/ui/button";
import { de } from "@/i18n/dictionaries/de";
import { en } from "@/i18n/dictionaries/en";
import { routes } from "@/lib/routes";

const legalLinks = (["imprint", "privacy", "accessibility"] as const).map((slug) => ({
  href: routes.legal("de", slug),
  label: de.pages.legal[slug],
}));

export const metadata: Metadata = {
  title: `${de.notFound.title} — Autak`,
};

/**
 * Shown for every address that does not exist. Unknown addresses have no
 * locale, so the page speaks German and English; the English part carries
 * its own lang attribute so screen readers switch the voice (WCAG 3.1.2).
 */
export default function GlobalNotFound() {
  return (
    <html lang="de">
      <body className="bg-white text-ink-800">
        <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-4 py-16 sm:px-6">
          <Image
            src="/images/autak-wordmark.png"
            alt="Autak e.V."
            width={716}
            height={241}
            className="h-10 w-auto self-start"
          />

          <h1 className="mt-10 text-[length:var(--text-display-sm)] leading-tight font-bold text-ink-900">
            {de.notFound.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">{de.notFound.body}</p>

          <div lang="en" className="mt-10 border-t border-ink-200 pt-10">
            <h2 className="text-2xl leading-tight font-bold text-ink-900">
              {en.notFound.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{en.notFound.body}</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/de">Zur Startseite</ButtonLink>
            <ButtonLink href="/en" variant="secondary">
              <span lang="en">To the homepage</span>
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-6 items-center text-ink-600 underline underline-offset-4 hover:text-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
