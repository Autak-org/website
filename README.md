# Autak.org

Website of [Autak e.V.](https://autak.org) — Next.js App Router, hosted on Vercel.

See [Autak Wiki](https://docs.google.com/document/d/11tZZiNiDaLBb1Cqoi1yJ0j3OJdiUpZftLDAJ7WeD7mA/edit?tab=t.ecpxjgrgw83r) for how-to's.

## Inhalte pflegen (Kurzüberblick)

- **Texte der Seiten** liegen als Markdown in `editorial/`. Jeder Ordner hat eine `_template.md`, die alle Felder erklärt.
- **Sprachen:** `*_de` und `*_en` werden von Hand geschrieben, alle anderen Sprachen (`*_fr`, `*_ja`, `*_zh_hk` …) maschinell mit `npm run translate:editorial`. Oberflächentexte stehen in `src/i18n/dictionaries/` (`de.ts`, `en.ts`), die übrigen Sprachen erzeugt `npm run translate` (nur neue Texte: `npm run translate -- --missing`). Die Liste der Sprachen steht in `src/i18n/config.ts` (und gespiegelt in `scripts/translate/utils/locales.py`).
- **Einfache Sprache:** Schalter im Kopfbereich auf deutschen Seiten, Adresse `/einfach/…`. Texte stehen in den Feldern `*_einfach` und in `src/i18n/dictionaries/einfach.ts`. Fehlt ein Text, erscheint das Standarddeutsch. Rechtstexte bleiben bewusst in Standardsprache.
- **Offene Aufgaben** (`editorial/positions/`): optional `effort_*` (Zeitaufwand), `period_*` (Zeitraum), `skills_*` (Vorkenntnisse) und `contact` (Dateiname einer Person aus `editorial/members/`). Jede Aufgabe hat eine eigene Seite mit Bewerbungsformular.
- **Bewerbungsformular:** Der Versand ist noch nicht angebunden. Dafür einen Mail-Dienst (z. B. Brevo) über eine API-Route anbinden und die Adresse in `site.applicationEndpoint` (`src/lib/site.ts`) eintragen; die Stelle im Code ist in `src/components/application-form.tsx` markiert.
- **Neuigkeiten** verlinken über `project: <ordner>` auf die passende Projektseite. **Projekte** zeigen mit `members: name-a, name-b` die Beteiligten.
- **Reportagen und Porträts** (`editorial/stories/<ordner>/`): aufgebaut wie ein Projekt, also `index.md` plus Abschnitte mit Text und Foto in `sections/`. `kind: reportage` erscheint auf „Neuigkeiten“, `kind: portrait` auf „Für Mitwirkende“ (Pflichtfeld `member:` mit dem Dateinamen aus `editorial/members/`). Mit `draft: true` ist eine Geschichte nur in der lokalen Vorschau (`npm run dev`) sichtbar. Vorlage: `editorial/stories/_template/`.
- **Werkstattbild:** Foto unter `public/images/` ablegen und in `editorial/capabilities/location.md` die Felder `image` und `image_alt_de`/`image_alt_en` ergänzen. Es erscheint dann auf der Karte „Standort“ der Partnerseite. Das geht bei jeder Karte in `editorial/capabilities/`.
- **Erklärung zur Barrierefreiheit** (`/de/legal/accessibility`, im Footer jeder Seite verlinkt): Text auf Deutsch und Englisch in `src/content/accessibility-statement.ts`. Nach jeder neuen Prüfung das Datum und die Liste der Einschränkungen anpassen. Neue Videos, PDFs oder eingebettete Angebote dort ergänzen, wenn sie nicht barrierefrei sind.
- **Videos** (`editorial/videos/`): Kurze Clips unter `public/videos/` laufen immer ohne Ton und brauchen `description_de` und `description_en`: was ist zu sehen? Ohne diese Felder bricht der Build ab. Videos mit Sprache gehören mit Untertiteln auf YouTube und werden nur verlinkt.
- **PDFs:** Der Inhalt steht zusätzlich als Text unter dem Download, weil die PDFs selbst nicht barrierefrei sind. Wird ein PDF ausgetauscht, auch `src/content/document-texts.ts` anpassen.
- **Seitenübersicht** (`/de/sitemap`, im Footer verlinkt): Projekte, Aufgaben und Geschichten erscheinen automatisch. Eine neue Einzelseite in `src/app/[locale]/sitemap/page.tsx` ergänzen.
- **Barrierefreiheit beim Pflegen:** Jedes Bild braucht einen Alternativtext (`*_alt_*`), der beschreibt, was zu sehen ist. Links öffnen im selben Tab. Pink auf Weiß und Weiß auf Pink nur mit `brand-600` oder dunkler; Links, die eine ganze Karte füllen, brauchen die Klasse `focus-inset`, sonst wird der Fokusrahmen abgeschnitten.
