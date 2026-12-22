import type { LegalBlock } from "@/content/legal.generated";

/**
 * Accessibility statement (Erklärung zur Barrierefreiheit), shown at
 * /<locale>/legal/accessibility and linked in the footer of every page.
 *
 * Unlike the other legal texts it is written by hand, not extracted from the
 * old site, so edit it here. Keep both languages in step, and after every new
 * accessibility check update the date under "Erstellung dieser Erklärung" /
 * "Preparation of this statement" and the list of limitations.
 *
 * Paragraphs and list items may contain links as [text](https://…),
 * [text](mailto:…) or [text](/en/…). List items that do not start with a
 * clause number are shown as a bulleted list.
 */
export const accessibilityStatement: Record<"de" | "en", readonly LegalBlock[]> = {
  de: [
    {
      type: "p",
      text: "Der Autak e.V. ist als privater, gemeinnütziger Verein nicht gesetzlich verpflichtet, eine Erklärung zur Barrierefreiheit zu veröffentlichen – weder nach dem Behindertengleichstellungsrecht des Bundes und der Länder noch nach dem Barrierefreiheitsstärkungsgesetz. Wir veröffentlichen sie freiwillig, weil uns eine Website wichtig ist, die alle Menschen nutzen können.",
    },
    {
      type: "p",
      text: "Diese Erklärung gilt für die Website https://autak.org in allen Sprachfassungen: Deutsch, Einfache Sprache, Englisch und 23 weitere Sprachen.",
    },
    { type: "h2", text: "Stand der Vereinbarkeit" },
    {
      type: "p",
      text: "Diese Website ist mit den Web Content Accessibility Guidelines (WCAG) 2.2, Konformitätsstufe AA, teilweise vereinbar. Alle Verstöße, die wir bei unserer Prüfung gefunden haben, sind behoben. Der Test mit einem Screenreader durch Menschen steht noch aus. Erst danach bewerten wir die Website neu.",
    },
    { type: "h2", text: "Nicht barrierefreie Inhalte" },
    {
      type: "p",
      text: "Diese Inhalte sind nur eingeschränkt zugänglich:",
    },
    {
      type: "li",
      text: "PDF-Dokumente: Der vereinfachte Zuwendungsnachweis und das Exposé zum BusBuddy sind als PDF nicht barrierefrei. Grund: Es sind ältere Dokumente ohne Überschriften und Bildbeschreibungen. Den vollständigen Inhalt gibt es als Text auf der Website, direkt unter dem jeweiligen Download.",
    },
    {
      type: "li",
      text: "Videos auf YouTube: Wir verlinken den Fernsehbeitrag „MDR – Einfach genial“ und unser Video vom Tag der Ingenieurwissenschaften. Beide laufen auf YouTube, nicht auf dieser Website. Für den Fernsehbeitrag haben wir keine Untertitel gefunden, unser eigenes Video hat nur automatisch erzeugte. Worum es im Fernsehbeitrag geht, steht kurz als Text auf der Startseite.",
    },
    {
      type: "li",
      text: "Maschinelle Übersetzungen: Die Seiten in den 23 weiteren Sprachen (zum Beispiel Arabisch, Türkisch oder Ukrainisch) sind maschinell übersetzt und noch nicht von Menschen geprüft. Sie können Fehler enthalten und schwerer verständlich sein. Maßgeblich sind die deutschen und englischen Seiten.",
    },
    {
      type: "li",
      text: "Rechtstexte: Impressum, Datenschutzerklärung, Satzung, Beitragsordnung und diese Erklärung gibt es nur auf Deutsch und Englisch, nicht in Einfacher Sprache und nicht in den weiteren Sprachen. Grund: Nur diese Fassungen sind rechtlich verbindlich. Auf Wunsch erklären wir Ihnen die Texte gern.",
    },
    {
      type: "li",
      text: "Externe Angebote: Spenden über PayPal, der Mitgliedsantrag (Google Formulare) und die Online-Teamtreffen (Google Meet) laufen auf Websites anderer Anbieter und liegen nicht in unserem Einflussbereich. Sie können auch per Überweisung spenden; die Bankverbindung steht auf der Startseite unter „Mitmachen“. Mitgliedsanträge nehmen wir auch per E-Mail an [info@autak.org](mailto:info@autak.org) entgegen. Zum Teamtreffen können Sie auch vor Ort in unsere Werkstatt kommen.",
    },
    { type: "h2", text: "Erstellung dieser Erklärung" },
    {
      type: "p",
      text: "Diese Erklärung wurde am 07.12.2026 erstellt. Grundlage ist eine Selbstbewertung durch Barrierehelden: automatisierte Tests aller Seiten in allen Sprachfassungen (axe-core) und manuelle Prüfungen von Tastaturbedienung, Fokus, Umbruch bei 320 Pixel Breite, Vergrößerung auf 200 Prozent, Textabständen, Größe der Bedienelemente, bewegten Inhalten, Textalternativen für Videos und PDF-Dokumente, Sprachauszeichnung und Farbkontrasten (auch über Bildern und Video, bei Bedienelementen und beim Tastaturfokus). Nicht geprüft wurde die Bedienung mit einem Screenreader. Letzte Überprüfung: 16.12.2026.",
    },
    { type: "h2", text: "Feedback und Kontakt" },
    {
      type: "p",
      text: "Sind Ihnen Mängel beim barrierefreien Zugang zu Inhalten dieser Website aufgefallen? Oder benötigen Sie Informationen in einer barrierefreien Form? Dann schreiben Sie uns: [info@autak.org](mailto:info@autak.org) oder nutzen Sie unser [Kontaktformular](/de/contact). Sie können uns auch anrufen: [+49 241 92133973](tel:+4924192133973). Wir antworten in der Regel innerhalb von zwei Wochen [bitte prüfen].",
    },
    { type: "h2", text: "Schlichtungsverfahren" },
    {
      type: "p",
      text: "Wenn Sie auf Ihre Rückmeldung keine zufriedenstellende Antwort erhalten, können Sie sich an die für Nordrhein-Westfalen zuständige Ombudsstelle wenden: Ombudsstelle für barrierefreie Informationstechnik des Landes Nordrhein-Westfalen bei der Landesbeauftragten für Menschen mit Behinderungen, Fürstenwall 25, 40219 Düsseldorf, E-Mail: [ombudsstelle-barrierefreie-it@mags.nrw.de](mailto:ombudsstelle-barrierefreie-it@mags.nrw.de), Website: [www.lbbp.nrw.de/ombudsstelle](https://www.lbbp.nrw.de/ombudsstelle).",
    },
    {
      type: "p",
      text: "Wurde erstellt mit [BarriereCloud](https://barrierecloud.de).",
    },
  ],
  en: [
    {
      type: "p",
      text: "As a private non-profit association, Autak e.V. is not legally required to publish an accessibility statement – neither under the German federal and state equality laws for people with disabilities nor under the Accessibility Strengthening Act (Barrierefreiheitsstärkungsgesetz). We publish it voluntarily because we want a website that everyone can use.",
    },
    {
      type: "p",
      text: "This statement applies to the website https://autak.org in all language versions: German, Plain German, English and 23 further languages.",
    },
    { type: "h2", text: "Compliance status" },
    {
      type: "p",
      text: "This website is partially compliant with the Web Content Accessibility Guidelines (WCAG) 2.2, conformance level AA. All violations we found in our assessment have been fixed. Testing by people using a screen reader is still to be done. We will reassess the website after that.",
    },
    { type: "h2", text: "Non-accessible content" },
    {
      type: "p",
      text: "The following content is only accessible to a limited extent:",
    },
    {
      type: "li",
      text: "PDF documents: the simplified donation receipt and the BusBuddy proposal are not accessible as PDFs. Reason: they are older documents without headings and image descriptions. Their full content is available as text on the website, directly below each download.",
    },
    {
      type: "li",
      text: "Videos on YouTube: we link to the television feature “MDR – Einfach genial” and to our video from the Engineering Sciences Day. Both play on YouTube, not on this website. We found no captions for the television feature; our own video only has automatically generated ones. A short text on the home page says what the television feature is about.",
    },
    {
      type: "li",
      text: "Machine translations: the pages in the 23 further languages (for example Arabic, Turkish or Ukrainian) are machine-translated and have not yet been checked by people. They may contain errors and be harder to understand. The German and English pages are authoritative.",
    },
    {
      type: "li",
      text: "Legal texts: the legal notice, privacy policy, statutes, schedule of contributions and this statement are only available in German and English, not in Plain German or the further languages. Reason: only these versions are legally binding. We are happy to explain the texts to you.",
    },
    {
      type: "li",
      text: "External services: donations via PayPal, the membership application (Google Forms) and the online team meetings (Google Meet) run on other providers' websites and are beyond our control. You can also donate by bank transfer; the bank details are on the home page under “Get involved”. We also accept membership applications by email at [info@autak.org](mailto:info@autak.org). You can also join the team meeting in person at our workshop.",
    },
    { type: "h2", text: "Preparation of this statement" },
    {
      type: "p",
      text: "This statement was prepared on 7 December 2026. It is based on a self-assessment by Barrierehelden: automated tests of all pages in all language versions (axe-core) and manual checks of keyboard operation, focus, reflow at a width of 320 pixels, zoom to 200 percent, text spacing, target size, moving content, text alternatives for videos and PDF documents, language markup and colour contrast (including over images and video, for controls and for keyboard focus). Not checked: use with a screen reader. Last review: 16 December 2026.",
    },
    { type: "h2", text: "Feedback and contact" },
    {
      type: "p",
      text: "Have you noticed any barriers to accessing the content of this website? Or do you need information in an accessible format? Then write to us at [info@autak.org](mailto:info@autak.org) or use our [contact form](/en/contact). You can also call us: [+49 241 92133973](tel:+4924192133973). We usually reply within two weeks [bitte prüfen].",
    },
    { type: "h2", text: "Conciliation procedure" },
    {
      type: "p",
      text: "If you do not receive a satisfactory answer to your feedback, you can contact the ombudsman's office responsible for North Rhine-Westphalia: Ombudsstelle für barrierefreie Informationstechnik des Landes Nordrhein-Westfalen bei der Landesbeauftragten für Menschen mit Behinderungen, Fürstenwall 25, 40219 Düsseldorf, Germany, email: [ombudsstelle-barrierefreie-it@mags.nrw.de](mailto:ombudsstelle-barrierefreie-it@mags.nrw.de), website: [www.lbbp.nrw.de/ombudsstelle](https://www.lbbp.nrw.de/ombudsstelle).",
    },
    {
      type: "p",
      text: "Created with [BarriereCloud](https://barrierecloud.de).",
    },
  ],
};
