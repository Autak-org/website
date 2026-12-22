/**
 * The text of the PDFs on the site, shown as normal page content next to the
 * download. The PDFs themselves lack headings, image descriptions and contrast
 * for screen readers and low vision, so the page carries the same content
 * (WCAG 1.1.1, 1.3.1, 1.4.3). Keep both in step when a PDF is replaced.
 */
export type DocumentBlock =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "steps"; items: readonly string[] };

export type DocumentText = {
  /** Language of the document, which may differ from the page (WCAG 3.1.2). */
  lang: "de" | "en";
  /** File size, shown in the download link. */
  size: string;
  blocks: readonly DocumentBlock[];
};

export const documentTexts: Readonly<Record<string, DocumentText>> = {
  "/onewebmedia/Vereinfachter-Zuwendungsnachweis.pdf": {
    lang: "de",
    size: "32 KB",
    blocks: [
      { type: "heading", text: "Spenden und Mitgliedsbeiträge bis 300 EUR" },
      {
        type: "text",
        text: "Vereinfachter Zuwendungsnachweis nach § 50 Abs. 2 Nr. 2 b) EStDV",
      },
      {
        type: "text",
        text: "Der Autak e.V. ist wegen Förderung von Wissenschaft u. Forschung; bürgerlichen Engagements; öffentl. Gesundheitswesen u. Gesundheitspflege; Erziehung, Volks- und Berufsbildung nach dem Freistellungsbescheid des Finanzamtes Aachen-Stadt, StNr 201/5905/6341 vom 16.06.2021 nach § 5 Absatz 1 Nr. 9 KStG von der Körperschaftsteuer und nach § 3 Nr. 6 des Gewerbesteuergesetzes von der Gewerbesteuer befreit.",
      },
      { type: "heading", text: "Angaben im Briefbogen" },
      {
        type: "list",
        items: [
          "Kontakt: Autak e.V., Ottostraße 51A, 52070 Aachen, Tel.: 0241 99761 044, E-Mail: info@autak.org",
          "Bankverbindung: Deutsche Skatbank, IBAN: DE76 8306 5408 0004 2950 99, BIC: GENODEF1SLR",
          "Sitz der Gesellschaft: Aachen; Vorsitzende: Juliane Schlierkamp; Stellv. Vorsitz.: Gernot Sümmermann; Registergericht: Aachen; Registernummer: VR 6176",
        ],
      },
    ],
  },
  "/downloads/bus_buddy_thesis_proposal.pdf": {
    lang: "en",
    size: "4 MB",
    blocks: [
      { type: "heading", text: "Development of inclusive Bus Navigation App" },
      { type: "text", text: "Master Thesis, 17.03.2026" },
      {
        type: "text",
        text: "Support people with disabilities in moving safely and independently on public transport, as barrier-free use of public transport is currently a major obstacle despite the UN Convention on the Rights of Persons with Disabilities.",
      },
      { type: "heading", text: "Pictures in the document" },
      {
        type: "list",
        items: [
          "Yellow app screen with a clock: “Kein Bus. Warte auf den Bus” (no bus, wait for the bus).",
          "Red app screen with a crossed-out bus: “Falscher Bus. Nicht einsteigen!” (wrong bus, do not get on).",
          "Green app screen with a bus and an arrow pointing in: “Richtiger Bus. Jetzt einsteigen!” (right bus, get on now).",
          "Yellow app screen: “Noch 5 Stationen. Weiterfahren” (5 more stops, stay on the bus).",
          "Green app screen with a bus and an arrow pointing out: “Station erreicht. Jetzt aussteigen!” (stop reached, get off now).",
          "Start screen with the destinations “Nach Hause” (home) and “Zur Arbeit” (to work), and a settings screen for setting the home and work address.",
          "Two photos: the inside of a bus above the windows, and a person pressing a button on the outside of a bus.",
        ],
      },
      { type: "heading", text: "Overview" },
      {
        type: "text",
        text: "People with intellectual or visual impairments and senior citizens or their relatives have a lot of difficulties using public buses. They are open to technical means to support them in using the buses more self-reliantly.",
      },
      {
        type: "text",
        text: "There was a previous Bachelor thesis that explored requirements and created a first app prototype: [final presentation on Google Drive](https://drive.google.com/uc?export=download&id=132gPtrHdiH4Bm6AOWh4UksCKQsCBViwW).",
      },
      { type: "text", text: "Autak e.V. provides:" },
      {
        type: "list",
        items: [
          "Contact to Mrs. Feldmann from Inclusion, Gender and Diversity Management Rectorate Staff Unit, RWTH Aachen.",
          "Contact to bus operator ASEAG, Aachen.",
          "Previous work from the Bachelor thesis.",
          "Regular reviews and feedback.",
        ],
      },
      { type: "heading", text: "Goals" },
      {
        type: "steps",
        items: [
          "Publish an app (BusBuddy) which informs a user with clear illustrations, descriptions and instructions whether a bus is the right one or the wrong one.",
          "Provide hardware for the buses where needed, to signal the phone via Bluetooth.",
          "Provide the server and connection to bus operators.",
        ],
      },
    ],
  },
};
