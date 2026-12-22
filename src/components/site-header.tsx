"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { routes } from "@/lib/routes";
import {
  defaultLocale,
  htmlLang,
  languageLocales,
  localeNames,
  machineTranslated,
  plainLocale,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/de";
import {
  ArrowRight,
  Check,
  Chevron,
  Close,
  Globe,
  Menu,
  PlainText,
} from "@/components/icons";

export type ProjectNavItem = {
  slug: string;
  name: string;
  tagline: string;
};

type Props = {
  locale: Locale;
  dictionary: Dictionary;
  projectNav: readonly ProjectNavItem[];
};

type NavLink = { href: string; label: string; hint?: string; external?: boolean };

export function SiteHeader({ locale, dictionary, projectNav }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const { nav, join, audiences } = dictionary;

  const primary: NavLink[] = [
    { href: routes.about(locale), label: nav.about },
    { href: routes.news(locale), label: nav.news },
    { href: routes.shop(locale), label: nav.shop },
    { href: routes.contact(locale), label: nav.contact },
  ];

  const projectLinks: NavLink[] = [
    { href: routes.projects(locale), label: nav.allProjects },
    ...projectNav.map((project) => ({
      href: routes.project(locale, project.slug),
      label: project.name,
      hint: project.tagline,
    })),
  ];

  const audienceLinks: NavLink[] = [
    {
      href: routes.members(locale),
      label: audiences.members.name,
      hint: audiences.members.blurb,
    },
    {
      href: routes.partners(locale),
      label: audiences.partners.name,
      hint: audiences.partners.blurb,
    },
    {
      href: routes.users(locale),
      label: audiences.users.name,
      hint: audiences.users.blurb,
    },
  ];

  const joinLinks: NavLink[] = [
    {
      href: routes.members(locale),
      label: join.visit,
      hint: audiences.members.blurb,
    },
    { href: site.meeting, label: join.meeting, hint: join.meetingHint, external: true },
    { href: routes.positions(locale), label: join.positions, hint: join.positionsHint },
    { href: site.paypal, label: join.donate, hint: join.donateHint, external: true },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Navigating away closes the mobile panel. Adjusting during render rather
  // than in an effect avoids a frame where the old panel is still open.
  const [panelPath, setPanelPath] = useState(pathname);
  if (panelPath !== pathname) {
    setPanelPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Escape dismisses the mobile panel and Tab stays inside it while open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  const solid = scrolled || open;
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)]">
      {/* Backdrop lives on the bar, not the header: filter creates a containing
          block that would otherwise trap the fixed mobile panel. */}
      <div
        className={cn(
          "border-b transition-colors duration-300",
          solid
            ? "border-ink-200 bg-white/95 backdrop-blur-xl"
            : "border-white/10 bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[var(--header-bar)] w-full max-w-7xl items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-10">
          <Link
            href={routes.home(locale)}
            className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5"
            aria-label={site.name}
          >
            <Image
              src="/images/autak-wordmark.png"
              alt=""
              width={716}
              height={241}
              priority
              className="h-8 w-auto"
            />
          </Link>

          <nav
            aria-label={dictionary.a11y.mainNav}
            className="ml-2 hidden min-w-0 flex-1 items-center lg:flex"
          >
            <NavItem
              href={routes.about(locale)}
              label={nav.about}
              solid={solid}
              active={isActive(routes.about(locale))}
            />
            <Dropdown
              label={nav.projects}
              items={projectLinks}
              solid={solid}
              active={isActive(routes.projects(locale))}
            />
            {primary.slice(1).map((link) => (
              <NavItem
                key={link.href}
                href={link.href}
                label={link.label}
                solid={solid}
                active={isActive(link.href)}
              />
            ))}
            <Dropdown
              label={nav.forYou}
              items={audienceLinks}
              solid={solid}
              active={audienceLinks.some((link) => isActive(link.href))}
            />
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
            <PlainToggle
              locale={locale}
              solid={solid}
              labels={dictionary.plain}
              className="inline-flex"
            />

            <LocaleMenu
              locale={locale}
              solid={solid}
              label={dictionary.a11y.languageLabel}
            />

            <Dropdown
              label={join.label}
              items={joinLinks}
              solid={solid}
              active={joinLinks.some((link) => !link.external && isActive(link.href))}
              variant="cta"
              align="end"
              className="hidden sm:block"
            />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dictionary.a11y.closeMenu : dictionary.a11y.openMenu}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
                solid ? "text-ink-900 hover:bg-ink-100" : "text-white hover:bg-white/15",
              )}
            >
              {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="fixed inset-x-0 top-header bottom-0 z-40 overflow-y-auto overscroll-contain bg-white lg:hidden"
        >
          <nav
            aria-label={dictionary.a11y.mainNav}
            className="mx-auto w-full max-w-7xl px-4 pt-4 pb-[max(5rem,env(safe-area-inset-bottom,0px))] sm:px-6"
          >
            <ul className="border-t border-ink-200">
              {[{ href: routes.projects(locale), label: nav.projects }, ...primary].map(
                (link) => (
                  <li key={link.href} className="border-b border-ink-200">
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center py-3.5 text-xl font-semibold transition-colors hover:text-brand-600",
                        isActive(link.href)
                          ? "text-brand-600 underline decoration-2 underline-offset-8"
                          : "text-ink-900",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>

            <MobileGroup title={dictionary.audiences.label} links={audienceLinks} onNavigate={close} />
            <MobileGroup title={join.label} links={joinLinks} onNavigate={close} />
            <MobileLocales
              locale={locale}
              label={dictionary.a11y.languageLabel}
              onNavigate={close}
            />
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function NavItem({
  href,
  label,
  solid,
  active,
}: {
  href: string;
  label: string;
  solid: boolean;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
        // Not only colour marks the current page (WCAG 1.4.1).
        active && "underline decoration-2 underline-offset-8",
        solid
          ? active
            ? "text-brand-600"
            : "text-ink-700 hover:bg-brand-50 hover:text-brand-600"
          : active
            ? "text-white"
            : "text-white/85 hover:bg-white/15 hover:text-white",
      )}
    >
      {label}
    </Link>
  );
}

/**
 * Hover-or-click disclosure. Hover opens it for pointer users, click and the
 * keyboard work identically, and Escape or a click outside closes it.
 */
function Dropdown({
  label,
  items,
  solid,
  active = false,
  variant = "nav",
  align = "start",
  className,
}: {
  label: string;
  items: NavLink[];
  solid: boolean;
  active?: boolean;
  variant?: "nav" | "cta";
  align?: "start" | "end";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Focus goes back to the button instead of getting lost (WCAG 2.4.3).
      if (wrapperRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const cta = variant === "cta";

  return (
    <div
      ref={wrapperRef}
      className={cn("relative", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      // Tabbing past the last entry closes the menu, so it never covers
      // the element that has focus next (WCAG 2.4.11).
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // The current page is one of this menu's entries.
        aria-current={active ? "true" : undefined}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors",
          active && "underline decoration-2 underline-offset-8",
          cta
            ? "bg-brand-600 px-5 py-2.5 text-white shadow-[0_10px_30px_-8px_rgba(255,0,102,0.55)] hover:bg-brand-700"
            : cn(
                "px-3 py-2 font-medium",
                solid
                  ? active
                    ? "text-brand-600"
                    : "text-ink-700 hover:bg-brand-50 hover:text-brand-600"
                  : active
                    ? "text-white"
                    : "text-white/85 hover:bg-white/15 hover:text-white",
              ),
        )}
      >
        {label}
        <Chevron
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open ? (
        <div
          id={id}
          className={cn(
            "absolute top-full z-50 w-72 pt-2",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          <ul className="max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink-200 bg-white py-2 shadow-xl">
            {items.map((item) => (
              <li key={item.href}>
                <MenuLink item={item} onNavigate={() => setOpen(false)} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function MenuLink({
  item,
  onNavigate,
}: {
  item: NavLink;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const current = !item.external && pathname === item.href;

  const content = (
    <>
      <span
        className={cn(
          "flex items-center gap-2 font-semibold group-hover:text-brand-600",
          current ? "text-brand-600 underline decoration-2 underline-offset-4" : "text-ink-900",
        )}
      >
        {item.label}
        {item.external ? (
          <ArrowRight className="h-3.5 w-3.5 -rotate-45 text-ink-500" />
        ) : null}
      </span>
      {item.hint ? (
        <span className="mt-0.5 block text-sm leading-snug text-ink-500">
          {item.hint}
        </span>
      ) : null}
    </>
  );

  const className = "focus-inset group block px-4 py-3.5 transition-colors hover:bg-brand-50";

  if (item.external) {
    return (
      <a
        href={item.href}
        onClick={onNavigate}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={className}
    >
      {content}
    </Link>
  );
}

function MobileGroup({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: NavLink[];
  onNavigate: () => void;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">
        {title}
      </h2>
      <ul className="mt-3 grid gap-2">
        {links.map((link) => (
          <li key={link.href} className="overflow-hidden rounded-2xl border border-ink-200">
            <MenuLink item={link} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function MobileLocales({
  locale,
  label,
  onNavigate,
}: {
  locale: Locale;
  label: string;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const hrefFor = (target: Locale) => swapLocale(pathname, locale, target);
  // Plain German is a variant of German, so German stays ticked there.
  const current = locale === plainLocale ? defaultLocale : locale;

  return (
    <section className="mt-8">
      <h2 className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">
        {label}
      </h2>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {languageLocales.map((item) => (
          <li key={item}>
            <Link
              href={hrefFor(item)}
              hrefLang={htmlLang[item]}
              lang={htmlLang[item]}
              onClick={onNavigate}
              aria-current={item === current ? "true" : undefined}
              className={cn(
                "flex min-h-12 items-center justify-between gap-2 rounded-2xl border px-3 py-3 text-sm font-medium",
                item === current
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-ink-200 text-ink-800",
              )}
            >
              <span className="min-w-0">
                <span className="block truncate">{localeNames[item]}</span>
                <span className="mt-0.5 block text-xs tracking-wide text-ink-600 uppercase">
                  {item}
                  {machineTranslated.has(item) ? " · auto" : ""}
                </span>
              </span>
              {item === current ? (
                <Check className="h-4 w-4 shrink-0 text-brand-500" />
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Language menu listing every locale, with a note on machine translation. */
function LocaleMenu({
  locale,
  solid,
  label,
}: {
  locale: Locale;
  solid: boolean;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Focus goes back to the button instead of getting lost (WCAG 2.4.3).
      if (wrapperRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const hrefFor = (target: Locale) => swapLocale(pathname, locale, target);
  // Plain German is a variant of German, so German stays ticked there.
  const current = locale === plainLocale ? defaultLocale : locale;

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:px-3",
          solid
            ? "border border-ink-200 bg-white/80 text-ink-700 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
            : "border border-white/20 bg-white/10 text-white hover:bg-white/15",
        )}
      >
        <Globe className="h-4 w-4" />
        {/* Name reads "Sprache wählen: DE", so it contains the visible text. */}
        <span className="sr-only">{label}: </span>
        <span className="uppercase">{current}</span>
        <Chevron
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open ? (
        <div id={id} className="absolute top-full right-0 z-50 w-64 pt-2">
          <ul className="max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink-200 bg-white py-2 shadow-xl">
            {languageLocales.map((item) => (
              <li key={item}>
                <Link
                  href={hrefFor(item)}
                  hrefLang={htmlLang[item]}
                  lang={htmlLang[item]}
                  onClick={() => setOpen(false)}
                  aria-current={item === current ? "true" : undefined}
                  className="focus-inset flex min-h-11 items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-brand-50"
                >
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block font-medium",
                        item === current ? "text-brand-600" : "text-ink-800",
                      )}
                    >
                      {localeNames[item]}
                    </span>
                    <span className="mt-0.5 block text-xs tracking-wide text-ink-600 uppercase">
                      {item}
                      {machineTranslated.has(item) ? " · auto" : ""}
                    </span>
                  </span>
                  {item === current ? (
                    <Check className="h-4 w-4 shrink-0 text-brand-500" />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Replaces the locale segment at the start of a path. */
function swapLocale(pathname: string, from: Locale, to: Locale) {
  const rest = pathname.startsWith(`/${from}`)
    ? pathname.slice(from.length + 1)
    : pathname;
  return `/${to}${rest}`;
}

/**
 * Switch between standard German and Einfache Sprache. Shown on German pages
 * only, since plain German is a German variant.
 */
function PlainToggle({
  locale,
  solid,
  labels,
  className,
}: {
  locale: Locale;
  solid: boolean;
  labels: Dictionary["plain"];
  className?: string;
}) {
  const pathname = usePathname();
  if (locale !== defaultLocale && locale !== plainLocale) return null;

  const plain = locale === plainLocale;
  const target = plain ? defaultLocale : plainLocale;

  return (
    <Link
      href={swapLocale(pathname, locale, target)}
      title={plain ? labels.toStandard : labels.toPlain}
      className={cn(
        "min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
        solid
          ? "border border-ink-200 bg-white/80 text-ink-700 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
          : "border border-white/20 bg-white/10 text-white hover:bg-white/15",
        className,
      )}
    >
      <PlainText className="h-4 w-4 shrink-0" />
      {/* Short word on phones, icon only next to the desktop nav. The full
          label stays the accessible name and contains the short word. */}
      <span aria-hidden="true" className="sm:hidden">
        {plain ? labels.toStandardShort : labels.toPlainShort}
      </span>
      <span className="max-sm:sr-only lg:max-xl:sr-only">
        {plain ? labels.toStandard : labels.toPlain}
      </span>
    </Link>
  );
}
