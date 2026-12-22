import type { Dictionary } from "./de";

/** Every key optional at any depth: missing plain texts fall back to German. */
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : T[K] extends readonly (infer U)[]
      ? readonly DeepPartial<U>[]
      : DeepPartial<T[K]>;
};

/**
 * Einfache Sprache (plain German). Written by hand, like `de.ts`.
 *
 * Rules used here: short sentences, one statement per sentence, common words,
 * no abbreviations, explain hard words, address the reader as „du“.
 * Only keys whose text differs from `de.ts` need to be listed.
 */
export const einfach: DeepPartial<Dictionary> = {
  meta: {
    title: "Autak e.V. in Einfacher Sprache",
    description:
      "Autak e.V. baut einen Rollstuhl, der Treppen fahren kann. Wir machen auch Apps und Websites ohne Barrieren. Und wir zeigen anderen, warum Inklusion wichtig ist.",
  },

  a11y: {
    skipToContent: "Zum Inhalt springen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    languageLabel: "Sprache wählen",
    mainNav: "Haupt-Menü",
    footerNav: "Menü unten auf der Seite",
    externalLink: "öffnet in neuem Tab",
    playVideo: "Video abspielen",
    pauseVideo: "Video anhalten",
    watchOnYoutube: "Bei YouTube ansehen",
    documentText: "Den Inhalt der PDF-Datei als Text lesen",
    pauseGallery: "Bilder anhalten",
    playGallery: "Bilder weiter laufen lassen",
    carousel: "Bilder",
    previousSlide: "Bild davor",
    nextSlide: "Nächstes Bild",
    slide: "Bild",
    breadcrumb: "Hier bist du gerade",
    submenu: "Weitere Seiten zeigen",
  },

  plain: {
    toPlain: "Einfache Sprache",
    toStandard: "Standard-Sprache",
    toPlainShort: "Einfach",
    toStandardShort: "Standard",
    onlyStandard:
      "Diesen Text gibt es nur in Standard-Sprache. Er ist rechtlich verbindlich.",
  },

  nav: {
    home: "Start",
    about: "Über uns",
    projects: "Projekte",
    news: "Neuigkeiten",
    positions: "Mithelfen ohne Geld, Praktikum, Abschlussarbeit",
    positionsShort: "Aufgaben für dich",
    shop: "Kaufen",
    contact: "Kontakt",
    donate: "Spenden",
    join: "Mitmachen",
    forYou: "Für dich",
    allProjects: "Alle Projekte",
  },

  audiences: {
    label: "Was interessiert dich?",
    partners: {
      name: "Für Firmen und Partner",
      blurb: "Uns mit Geld oder Sachen helfen. Mit uns zusammen arbeiten. Uns Aufträge geben.",
    },
    users: {
      name: "Für Nutzerinnen und Nutzer",
      blurb: "Unsere Produkte ansehen, kaufen und mit uns verbessern",
    },
    members: {
      name: "Für Leute, die mitmachen wollen",
      blurb: "Reinschauen, uns kennenlernen, mitmachen",
    },
  },

  join: {
    label: "Mitmachen",
    visit: "Mitmachen",
    member: "Mitglied werden",
    memberHint: "Das Formular für neue Mitglieder ausfüllen",
    meeting: "Zum Treffen im Internet",
    meetingHint: "Jeden Montag um 17 Uhr und jeden Donnerstag um 18:15 Uhr",
    positions: "Offene Aufgaben (ohne Bezahlung)",
    positionsHint: "Mithelfen ohne Geld, Praktikum oder Abschlussarbeit",
    donate: "Spenden",
    donateHint: "Das ganze Geld geht in Barrierefreiheit.",
  },

  hero: {
    titleLead: "Inklusion in",
    titleAccent: "Innovation",
    body: "Wir bauen Technik gegen Barrieren im Alltag. So können Menschen selbst über ihr Leben bestimmen.",
    primary: "Projekte ansehen",
    secondary: "Den Verein unterstützen",
    scroll: "Weiter",
    imageAlt:
      "2 Mitglieder von Autak lächeln. Sie tragen pinke T-Shirts vom Verein. Sie stehen neben einem Rollstuhl. Der Ort ist der Katschhof vor dem Dom in Aachen.",
  },

  mission: {
    eyebrow: "Unser Ziel",
    title: "Kannst du eine Frau im Rollstuhl zu dir nach Hause einladen?",
    lead: "Denk kurz nach. Dann merken die meisten Menschen: Eine kleine Treppe ist ein Hindernis. Oder die Tür ist zu schmal. Dann musst du sagen: \"Nein\".",
    body: [
      "Autak ist ein gemeinnütziger Verein. Gemeinnützig heißt: Wir wollen kein Geld verdienen. Wir wollen anderen helfen. Unser Ziel: Menschen mit Behinderung sollen es im Leben leichter haben. Wir sind Studierende. Wir lernen ganz verschiedene Fächer. Wir bauen an Fahrzeugen und Hilfsmitteln für alle. Niemand soll zurückbleiben.",
      "Auf der Welt gibt es mehr als 140 Millionen Menschen im Rollstuhl. Mit deiner Hilfe können mehr Menschen davon erfahren. Und wir können diese Menschen mit unseren Erfindungen unterstützen. Wir verdienen auch Geld mit unseren Produkten. Das ganze Geld davon geht zurück in die Entwicklung.",
    ],
    imageAlt:
      "2 Mitglieder von Autak stehen neben einem großen Plakat. Darauf steht: „Inklusion durch Innovation“. Auf dem Plakat stehen auch unsere 3 Säulen: Hardware, Software und Awareness.",
  },

  pillars: {
    eyebrow: "3 Säulen",
    title: "So bauen wir Barrieren ab",
    subtitle:
      "Technik allein ist nicht genug. Wir arbeiten an 3 Dingen gleichzeitig: an Geräten, an Programmen und an den Gedanken der Menschen.",
    items: {
      hardware: {
        name: "Hardware",
        headline: "Werkzeuge und Geräte für den Alltag",
        body: "Wir bauen Dinge zum Anfassen. Sie sollen das Leben leichter machen. Die Ideen dafür kommen von Menschen mit Behinderung.",
      },
      software: {
        name: "Software",
        headline: "Apps und Websites",
        body: "Wir machen Programme für Handy und Computer. Sie finden Wege ohne Barrieren. Und sie machen Wissen für alle zugänglich.",
      },
      awareness: {
        name: "Awareness",
        headline: "Reden und Verstehen",
        body: "Awareness heißt: Menschen sollen Barrieren bemerken. Dafür machen wir Aktionen und Veranstaltungen. Und wir schreiben Beiträge in sozialen Medien. So sehen auch Menschen ohne Behinderung die Barrieren.",
      },
    },
  },

  flagship: {
    videoDescription:
      "Das Video zeigt viele kurze Bilder. Zuerst siehst du die Werkstatt mit Teilen aus Metall, Rädern und Kabeln. Eine Person bohrt ein Loch. Dann siehst du das Team beim CYBATHLON. Das ist ein Wettbewerb für Technik, die Menschen mit Behinderung hilft. Du siehst die Halle und den Rollstuhl von hinten. Die Menschen tragen pinke T-Shirts. Der Fahrer trägt einen Helm und lächelt. Am Ende fährt der Rollstuhl.",
    eyebrow: "Unser Prototyp",
    title: "Ein Rad, mit dem Treppen ganz normal zu fahren sind",
    body: [
      "Wir bauen Dinge, mit denen man sich fortbewegen kann. Das Rad kann man für viele Dinge nutzen. Zum Beispiel für einen Rollstuhl, für einen Kinderwagen oder für ein Krankenhaus-Bett.",
    ],
    features: [
      "Fährt über Treppen, Stufen und Bordsteine",
      "Hebt den Sitz hoch. So bist du auf Augenhöhe.",
      "Wir entwickeln offen. Das Geld kommt aus Spenden und Hilfe.",
    ],
    cta: "Mehr über den Rollstuhl",
    imageAlt:
      "Der neueste Prototyp von Autak. Ein Prototyp ist ein erstes Modell zum Testen. Es ist ein schwarzer Rollstuhl mit pinkem Logo. Auf jeder Seite hat er mehrere kleine Räder. Mit diesen Rädern kann er Treppen fahren.",
  },

  gallery: {
    eyebrow: "Einblicke",
    title: "Aus der Werkstatt und von der Straße",
    subtitle:
      "Bilder aus Aachen: Test-Fahrten, Veranstaltungen und die Menschen von Autak.",
    photos: {
      teamCathedral: "Das Team von Autak steht vor dem Aachener Dom.",
      outdoorEvent: "Menschen im Rollstuhl bei einer Veranstaltung von Autak. Sie sind draußen.",
      workshop: "Arbeit am Prototyp in der Werkstatt.",
      lasertag: "Menschen spielen Lasertag im Rollstuhl. Die Halle ist dunkel.",
      booth: "Ein Stand von Autak auf einer Messe. Dort steht der Prototyp vom Rollstuhl.",
      cityStand: "Ein Stand von Autak in der Innenstadt von Aachen.",
      teamOutdoors: "Ein Gruppen-Foto vom Team. Das Team ist draußen.",
    },
  },

  press: {
    eyebrow: "Presse",
    title: "Autak bei „Einfach genial“",
    body: "„Einfach genial“ ist eine Sendung über Wissenschaft vom Sender MDR. Die Sendung hat unseren Prototyp besucht. Sie zeigt: So fährt der Rollstuhl über Stufen.",
    watch: "Film ansehen",
    videoNote:
      "Manche Videos sind bei YouTube. Wenn du darauf klickst, kommst du zu YouTube. Die kurzen Videos aus unserer Werkstatt haben keinen Ton. Sie starten von allein, sobald du sie siehst.",
    videoTitle: "MDR „Einfach genial“ über den Rollstuhl von Autak",
    citations: "Mehr Berichte",
  },

  projects: {
    eyebrow: "Projekte",
    title: "Daran arbeiten wir gerade",
    subtitle:
      "Wir bauen Maschinen und machen Apps. Jedes Projekt fängt bei unserem Team in Aachen an.",
  },

  partners: {
    eyebrow: "Unterstützer",
    title: "Diese tollen Leute und Firmen helfen uns",
  },

  involve: {
    eyebrow: "Mitmachen",
    title: "Barrieren baut man nicht allein ab",
    subtitle:
      "Wir brauchen die Meinung von vielen Menschen. Nur so können wir Barrieren wirklich abbauen. Mach mit! Du kannst löten, programmieren oder planen. Alles hilft.",
    cards: {
      member: {
        title: "Mitglied werden",
        body: "Werde Mitglied im Verein. So hilfst du uns für lange Zeit.",
        cta: "Zum Formular für neue Mitglieder",
      },
      meeting: {
        title: "Treffen im Internet",
        body: "Unsere Treffen sind offen für alle. Du kannst vor Ort kommen oder im Internet dabei sein. Wir treffen uns jeden Montag um 17 Uhr und jeden Donnerstag um 18 Uhr. Schau einfach vorbei!",
        cta: "Zum Treffen im Internet",
      },
      donate: {
        title: "Spenden",
        body: "Deine ganze Spende geht in Barrierefreiheit.",
        cta: "Mit PayPal spenden",
      },
    },
    bankLabel: "Oder du überweist das Geld",
    bankHolder: "Name auf dem Konto",
    bankName: "Bank",
  },

  contact: {
    eyebrow: "So erreichst du uns",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    addressLabel:
      "Unser Raum: Offene Treffen jeden Montag um 17 Uhr und jeden Donnerstag um 18 Uhr",
    directions: "Auf der Karte ansehen",
    imageAlt:
      "Ein Mitglied von Autak im pinken T-Shirt vom Verein. Es steht vor dem Dom in Aachen.",
    teamImageAlt:
      "Das Team von Autak in seinem Raum. 8 Mitglieder sitzen auf Sofas. Hinter ihnen ist eine Wand mit Pflanzen. Ein Mitglied sitzt im Rollstuhl.",
    formTitle: "Nachricht schreiben",
    formIntro:
      "Das Formular öffnet dein E-Mail-Programm. Darin ist schon eine Nachricht an info@autak.org vorbereitet.",
    nameLabel: "Name",
    subjectLabel: "Thema",
    messageLabel: "Nachricht",
    submit: "Nachricht senden",
    hours: "Offene Treffen im Internet und vor Ort: jeden Montag um 17 Uhr und jeden Donnerstag um 18 Uhr",
    accessLabel: "Eingang ohne Barrieren",
    access: "Der Eingang hat keine Stufen. Die Tür zur Toilette hat auch keine Stufen.",
  },

  pages: {
    sitemap: {
      title: "Alle Seiten",
      intro: "Hier findest du alle Seiten dieser Website.",
    },

    about: {
      eyebrow: "Über uns",
      title: "Ein Team aus Aachen mit vielen verschiedenen Fächern",
      intro:
        "Wir sind Studierende von der RWTH und der FH Aachen. Das sind 2 Hochschulen. Auch Menschen mit Beruf machen mit. Zusammen arbeiten wir für Barrierefreiheit.",
      groups: {
        team: {
          title: "Unser Team",
          body: "Diese Menschen arbeiten gerade an Prototypen, Apps und Veranstaltungen.",
        },
        alumni: {
          title: "Ehemalige",
          body: "Diese Menschen haben Autak früher mitgestaltet. Jetzt machen sie etwas anderes. Vieles, was heute fährt, haben sie gebaut.",
        },
        supporters: {
          title: "Unterstützerinnen und Unterstützer",
          body: "Diese Menschen begleiten uns. Sie haben viel Erfahrung. Sie kennen viele Leute. Und sie sagen uns ehrlich ihre Meinung.",
        },
      },
      ctaTitle: "Willst du mit uns Barrieren abbauen?",
      ctaBody:
        "Wir brauchen immer Menschen, die sich auskennen!\n\n Melde dich gerne bei uns. Nur zusammen kommt das Projekt voran.",
    },

    projects: {
      eyebrow: "Projekte",
      title: "Hardware, Software und Awareness",
      intro:
        "Das sind die 3 Säulen von unserem Verein. Jedes Projekt gehört zu einer dieser Säulen.",
      contribution: "Hier kannst du helfen:",
      status: "So weit sind wir",
    },

    project: {
      backToProjects: "Alle Projekte",
      overview: "Überblick",
      videos: "Videos",
      gallery: "Bilder",
      nextProject: "Nächstes Projekt",
      contributeTitle: "Hier kannst du mitarbeiten",
      participantsTitle: "Wer mitmacht",
    },

    news: {
      eyebrow: "Neuigkeiten",
      title: "Das passiert bei Autak",
      intro:
        "Prototypen, Veranstaltungen, Presse und Menschen",
      categories: {
        all: "Alle",
        prototype: "Prototyp",
        event: "Veranstaltung",
        press: "Presse",
        team: "Team",
        product: "Produkt",
      },
      wheelHint: "Das Rad dreht sich, während du liest.",
      toProject: "Zum Projekt",
    },

    stories: {
      kinds: {
        reportage: "Bericht",
        portrait: "Wer ist das?",
      },
      reportagesTitle: "Berichte mit Fotos",
      reportagesIntro: "Fotos und Texte aus der Werkstatt und von unseren Treffen.",
      portraitsTitle: "Menschen bei Autak",
      portraitsIntro:
        "Hier erzählen Leute aus dem Verein: So bin ich zu Autak gekommen. Daran arbeite ich.",
      readMore: "Weiter lesen",
      portraitOf: "Das ist",
      backToNews: "Zurück zu den Neuigkeiten",
      backToMembers: "Zurück zur Seite für Leute, die mitmachen wollen",
    },

    positions: {
      eyebrow: "Ehrenamt, Praktikum und Abschlussarbeit",
      title: "Zeig, was du kannst, und lerne Neues dazu",
      intro:
        "In unserem Team ändert sich oft etwas. Darum brauchen wir Menschen wie dich. Bring dein Wissen mit ein. So hilfst du unseren Nutzerinnen und Nutzern. Sie können dann mehr selbst bestimmen.",
      openTitle: "Offene Aufgaben (ohne Bezahlung)",
      openIntro:
        "Jede Aufgabe kannst du auf 3 Arten machen: als Ehrenamt, als Praktikum oder als Abschlussarbeit. Ehrenamt heißt: Du hilfst freiwillig und ohne Geld. Im Steckbrief steht, wie viel Zeit du brauchst. Dort steht auch, was du schon können solltest und wen du fragen kannst. Du kannst dich dort direkt bewerben.",
      kinds: {
        thesis: "Abschlussarbeit",
        internship: "Praktikum",
        both: "Abschlussarbeit oder Praktikum",
        volunteer: "Mithelfen ohne Geld",
      },
      effortLabel: "So viel Zeit brauchst du",
      periodLabel: "Wann",
      skillsLabel: "Das solltest du schon können",
      contactLabel: "Frag diese Person",
      byArrangement: "Das besprechen wir zusammen",
      applyCta: "Infos und Bewerbung",
      backToList: "Alle offenen Aufgaben",
      profileTitle: "Infos zur Aufgabe",
      taskLabel: "Darum geht es",
      learnLabel: "Das lernst du",
      fieldLabel: "Passende Fächer",
      proposalTitle: "Ein Beispiel für ein Thema",
      proposalBody:
        "Hier ist ein fertig beschriebenes Thema aus unserem App-Projekt. Es zeigt dir: So kann eine Arbeit bei uns aussehen.",
      proposalCta: "Beschreibung vom Thema herunterladen (PDF)",
      nothingTitle: "Nichts für dich dabei?",
      nothingBody:
        "Komm zu unserem Treffen. Es ist jede Woche. Dort kannst du dir eine Aufgabe aussuchen. Es gibt für alle etwas zu tun.",
    },

    application: {
      title: "Jetzt bewerben",
      intro:
        "Erzähl uns kurz: Wer bist du? Warum findest du die Aufgabe spannend? Wir antworten dir in 2 Wochen.",
      positionLabel: "Aufgabe",
      nameLabel: "Name",
      emailLabel: "E-Mail",
      phoneLabel: "Telefon",
      motivationLabel: "Warum findest du die Aufgabe spannend?",
      motivationHint: "Ein paar Sätze sind genug.",
      cvLabel: "Lebenslauf",
      cvHint: "Als PDF-Datei oder Word-Datei. Die Datei darf höchstens 5 MB groß sein.",
      privacyHint:
        "Wir brauchen deine Angaben für deine Bewerbung. Mehr dazu steht in der",
      privacyLink: "Datenschutz-Erklärung",
      requiredHint: "Felder mit * musst du ausfüllen.",
      optional: "freiwillig",
      submit: "Bewerbung abschicken",
      errorSummary: "Bitte prüfe deine Angaben:",
      errors: {
        name: "Bitte schreib deinen Namen.",
        email: "Bitte schreib deine E-Mail-Adresse.",
        emailFormat: "Diese E-Mail-Adresse stimmt nicht. Bitte schreib sie so: name@beispiel.de",
        motivation: "Bitte schreib kurz: Warum findest du die Aufgabe spannend?",
        cvType: "Bitte lade den Lebenslauf als PDF-Datei oder Word-Datei hoch.",
        cvSize: "Die Datei ist zu groß. Sie darf höchstens 5 MB groß sein.",
      },
      notConnected:
        "Wichtig: Das Abschicken funktioniert noch nicht. Bitte schick deine Bewerbung so lange per E-Mail an info@autak.org.",
      sent: "Deine Angaben sind vollständig. Das Abschicken funktioniert aber noch nicht. Bitte schick deine Bewerbung und deinen Lebenslauf per E-Mail an info@autak.org.",
    },

    shop: {
      eyebrow: "Shop",
      title: "Wenn du hier kaufst, hilfst du beim Entwickeln",
      intro:
        "Wir verdienen Geld mit unseren Produkten. Das ganze Geld davon geht zurück in die Entwicklung. Zum Beispiel in das nächste Modell vom Rollstuhl, der Treppen fahren kann.",
      availability: {
        available: "Gibt es jetzt",
        soon: "Gibt es bald",
        "sold-out": "Ausverkauft",
      },
      notifyTitle: "Bestellen",
      notifyBody:
        "Du kannst im Moment per E-Mail bei uns bestellen. Danach schicken wir dir die Rechnung. Und wir schicken dir alle wichtigen Infos.",
      notifyCta: "Per E-Mail bestellen",
    },

    contact: {
      eyebrow: "Kontakt",
      title: "Schreib uns, ruf an oder komm vorbei!",
      intro:
        "Du hast eine Meinung zum Rollstuhl? Du hast eine Idee für ein Projekt? Oder du willst etwas ganz anderes? Wir freuen uns auf dich!",
    },

    legal: {
      eyebrow: "Rechtliches",
      imprint: "Impressum",
      privacy: "Datenschutz-Erklärung",
      statutes: "Satzung",
      contributions: "Beitrags-Ordnung",
      accessibility: "Erklärung zur Barriere-Freiheit",
      intro: {
        imprint: "Hier steht, wer diese Website macht. Das muss nach dem Gesetz hier stehen.",
        privacy: "So gehen wir mit deinen Daten um.",
        statutes: "Die Satzung von Autak e.V. Die Satzung sind die Regeln für den Verein.",
        contributions: "Hier steht, wie viel Geld Mitglieder zahlen. Das haben die Mitglieder zusammen beschlossen.",
        accessibility:
          "Hier steht, wie gut alle Menschen diese Website benutzen können. Und wo du uns Probleme melden kannst.",
      },
      otherDocuments: "Weitere Texte",
    },

    partners: {
      eyebrow: "Für Firmen und Partner",
      title: "Das bekommst du, wenn du mit Autak zusammenarbeitest",
      intro:
        "Wir brauchen Geld, Sachen und Hilfe von Firmen und Partnern. Alles davon geht ganz in unsere Arbeit. So bauen wir fertige Produkte, die wir zeigen können. Wir freuen uns über jede Hilfe. Darum zeigen wir auch gern, wer uns hilft.",
      pressTitle: "In der Öffentlichkeit",
      pressIntro:
        "Viele haben schon über unsere Arbeit berichtet. Zum Beispiel Sender aus der Region und Programme für neue Ideen. Wir zeigen gern öffentlich, wer uns hilft.",
      videoTitle: "Sieh dir an, woran wir arbeiten",
      videoIntro:
        "Statt einem Heft zeigen wir dir Videos. Aus der Werkstatt, von Test-Fahrten und von Veranstaltungen.",
      capabilitiesTitle: "Ort und Können",
      capabilitiesIntro:

        "Das können wir in Aachen selbst machen.",

      financeTitle: "Wofür wir das Geld ausgeben",
      financeIntro:
        "Wir sind ein gemeinnütziger Verein. Darum müssen wir alles Geld nach unserer Satzung ausgeben. Die Satzung sind die Regeln für den Verein. Das heißt: Auch Geld ohne festen Zweck geben wir für die Entwicklung in den Teams aus. Mehr dazu steht in unserer Satzung.",
      finance: [
        {
          title: "Alles für die Entwicklung",
          body: "Wir verdienen Geld mit unseren Produkten. Das ganze Geld davon geht zurück in Prototypen und Material.",
        },
        {
          title: "Ohne Bezahlung",
          body: "Alle im Verein arbeiten ohne Geld. Beiträge von Mitgliedern und Spenden bezahlen Material, Werkstatt und Veranstaltungen.",
        },
      ],
      ctaTitle: "Lass uns über eine Zusammenarbeit reden",
      ctaBody:
        "Du kannst uns Sachen schenken. Du kannst etwas für uns herstellen. Du kannst uns Geld geben. Oder wir machen zusammen ein Projekt. Wir freuen uns über deine Ideen.",
    },

    users: {
      eyebrow: "Für Nutzerinnen und Nutzer",
      title: "Zusammen mit den Menschen gemacht, die es benutzen",
      intro:
        "Wir fragen Menschen mit Behinderung, ihre Familien und Test-Personen nach ihrer Meinung. Daraus machen wir unsere Produkte. Deine Meinung ist uns wichtig.",
      projectsTitle: "Produkte und Projekte",
      projectsIntro: "Daran arbeiten wir. Oder daran haben wir schon gearbeitet.",
      videoTitle: "So werden unsere Produkte benutzt",
      videoIntro: "Neue Modelle und Fotos von unseren Prototypen.",
      ctaTitle: "Deine Meinung ist am wichtigsten",
      ctaBody:
        "Du hast eine tolle Idee? Wie können wir dir das Leben leichter machen? Schreib uns.",
    },

    members: {
      eyebrow: "Für Mitglieder",
      title: "Montag um 17 Uhr und Donnerstag um 18 Uhr",
      intro:
        "Wir brauchen Menschen, die löten, bauen, programmieren, schreiben und planen. Du kannst das alles auch bei uns lernen.",
      meetingTitle: "Komm zum offenen Treffen",
      meetingBody:
        "Unsere Treffen sind offen für alle. Du kannst vor Ort kommen oder im Internet dabei sein. Wir treffen uns jeden Montag um 17 Uhr und jeden Donnerstag um 18 Uhr.\n\nDu kannst einfach kommen und mitmachen. Du kannst dich auch vorher anmelden. Dann wissen wir Bescheid. Und wir nehmen uns Zeit für dich.",
      meetingCta: "Zum Treffen im Internet",
      meetingWhere: "Oder komm vorbei",
      videoTitle: "Veranstaltungen und Kurse",
      videoIntro: "Videos aus der Werkstatt, von Veranstaltungen und vom Aufbau.",
      voicesTitle: "Das sagt unser Team",
      voicesIntro: "So haben Mitglieder bei uns angefangen.",
      projectsTitle: "Diese Projekte brauchen Hilfe",
      projectsIntro:
        "Du findest nichts Passendes? Dann komm vorbei und fang dein eigenes Projekt an.",
      stepsTitle: "So fängst du an",
      stepsIntro: "Wir helfen dir: vom ersten Treffen bis zu deiner ersten eigenen Aufgabe.",
      steps: [
        {
          title: "Für das Treffen anmelden",
          body: "Melde dich unten für ein Treffen an. Du kannst im Internet dabei sein. Oder du kommst zu uns in den Raum.",
        },
        {
          title: "Kennenlernen",
          body: "Beim Treffen lernst du das Team kennen. Und du lernst unsere Projekte kennen. Erzähl uns, was dich interessiert.",
        },
        {
          title: "Reinschauen",
          body: "Du schaust dir ein paar Wochen lang ein Projekt an. Du musst nichts versprechen.",
        },
        {
          title: "Erste Aufgabe mit Hilfe",
          body: "Du machst eine erste kleine Aufgabe. Ein Mitglied mit Erfahrung hilft dir dabei.",
        },
      ],
      signupTitle: "Für das Treffen anmelden",
      signupIntro:
        "Das Formular öffnet dein E-Mail-Programm. Darin ist schon eine Anmeldung an info@autak.org vorbereitet.",
      signupNameLabel: "Dein Name",
      signupOptional: "freiwillig",
      signupDateLabel: "Welches Treffen?",
      signupDates: {
        monday: "Montag, 17 Uhr",
        thursday: "Donnerstag, 18 Uhr",
      },
      signupModeLabel: "Wie bist du dabei?",
      signupModes: {
        online: "Im Internet",
        onsite: "Vor Ort in unserem Raum",
      },
      signupNoteLabel: "Was interessiert dich?",
      signupSubmit: "Anmeldung schicken",
      signupSubject: "Anmeldung für das Treffen",
      ctaTitle: "Willst du mitmachen?",
      ctaBody:
        "Du willst Mitglied werden? Dann füll das Formular für neue Mitglieder aus. Du kannst aber auch vorher vorbeikommen und uns kennenlernen.",
    },
  },

  common: {
    readMore: "Weiterlesen",
    viewAll: "Alle ansehen",
    learnMore: "Mehr lesen",
    seeProject: "Zum Projekt",
    seeAllProjects: "Alle Projekte ansehen",
    seeAllNews: "Alle Neuigkeiten",
    apply: "Jetzt bewerben",
    contactNow: "Jetzt Kontakt aufnehmen",
    writeUs: "Schreib uns",
    backHome: "Zur Startseite",
    externalShop: "Zum Shop",
    or: "oder",
  },

  footer: {
    tagline: "Inklusion in Innovation.",
    sitemap: "Seiten",
    audiences: "Für dich",
    legal: "Rechtliches",
    followUs: "Folge uns",
    imprint: "Impressum",
    privacy: "Datenschutz-Erklärung",
    statutes: "Satzung",
    contributions: "Beitrags-Ordnung",
    rights: "Alle Rechte vorbehalten.",
    newsletterTitle: "Treffen im Internet",
    newsletterBody: "Offene Treffen vor Ort und im Internet: jeden Montag um 17 Uhr und jeden Donnerstag um 18 Uhr",
  },

  notFound: {
    title: "Diese Seite gibt es nicht",
    body: "Vielleicht ist die Seite jetzt woanders. Auf der Startseite findest du alles Wichtige.",
  },
};
