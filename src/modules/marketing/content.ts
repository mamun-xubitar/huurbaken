export const locales = ["en", "nl"] as const;
export type Locale = (typeof locales)[number];
export type PublicPage = "home" | "process" | "about" | "faq" | "sell" | "privacy";

const slugs: Record<Locale, Record<PublicPage, string>> = {
  en: {
    home: "",
    process: "how-it-works",
    about: "about",
    faq: "faq",
    sell: "sell",
    privacy: "privacy",
  },
  nl: {
    home: "",
    process: "zo-werkt-het",
    about: "over-ons",
    faq: "veelgestelde-vragen",
    sell: "verkopen",
    privacy: "privacy",
  },
};

export function hasLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localePath(locale: Locale, page: PublicPage) {
  const slug = slugs[locale][page];
  return `/${locale}${slug ? `/${slug}` : ""}` as const;
}

export function pageFromSlug(locale: Locale, slug: string): PublicPage | undefined {
  return (Object.entries(slugs[locale]).find(([, value]) => value === slug)?.[0] ?? undefined) as
    PublicPage | undefined;
}

export type Question = { question: string; answer: string };
export type PageSection = { title: string; body: string };

export const copy = {
  en: {
    language: "Language",
    nav: {
      process: "How it works",
      about: "About",
      faq: "FAQ",
      sell: "Tell us about your property",
      privacy: "Privacy",
    },
    home: {
      eyebrow: "A direct buyer for rented property",
      title: "Your property. A clearer next chapter.",
      intro:
        "Sell your rented home directly to us. One thoughtful conversation, a straightforward offer, and room for your tenants to stay settled.",
      primary: "Tell us about your property",
      secondary: "See how it works",
      aside: "A considered sale, with tenants in mind",
      trust: ["No broker fees", "Existing tenants can stay", "Clear, personal communication"],
      sectionEyebrow: "A simple, considered process",
      sectionTitle: "A direct sale, step by step.",
      steps: [
        {
          number: "01",
          title: "Tell us the basics",
          body: "Share a few details about the property and how to reach you. There is no obligation.",
        },
        {
          number: "02",
          title: "Talk it through",
          body: "We review the information and ask any questions. You stay in control of the conversation.",
        },
        {
          number: "03",
          title: "Consider an offer",
          body: "If the property is a fit, we explain our proposal and the next steps in plain language.",
        },
      ],
      propertyEyebrow: "What we look for",
      propertyTitle: "Rented homes, in all their forms.",
      propertyIntro:
        "From one apartment to a whole residential building, tell us what you own and we’ll take a thoughtful look.",
      properties: ["Apartments", "Family homes", "Multi-family buildings", "Other rented property"],
      ctaTitle: "Start with a simple introduction.",
      ctaBody: "Tell us where the property is and how to contact you. We’ll take it from there.",
    },
    pages: {
      process: {
        title: "A direct sale, made clear.",
        description:
          "See how a direct sale of your rented property can work, from first note to considered offer.",
        intro:
          "Selling a rented home should feel understandable from the first conversation. We take time to learn about the property, explain what comes next, and respect the people who call it home.",
        sections: [
          {
            title: "01 · Share the essentials",
            body: "Tell us the property type, location and a little about your situation. A first conversation is simply a way to see whether we may be a good fit.",
          },
          {
            title: "02 · Have an honest conversation",
            body: "We review what you share, then talk through the building, tenancy and your timing. We will explain what information could help us understand the property.",
          },
          {
            title: "03 · Review a considered proposal",
            body: "If we can move forward, we set out a clear proposal and answer your questions. You decide whether it works for you; there is no pressure to accept.",
          },
          {
            title: "04 · Plan the next steps",
            body: "If you choose to proceed, the details and timing are agreed with you. Existing tenancies are part of that conversation and are treated with care.",
          },
        ],
      },
      about: {
        title: "Good property decisions start with listening.",
        description:
          "Meet Huurbaken, a direct buyer focused on rented homes and respectful conversations.",
        intro:
          "Huurbaken is a fictional property buyer built around a simple idea: owners deserve a direct, thoughtful way to explore a sale, and tenants deserve to be treated with consideration.",
        sections: [
          {
            title: "Direct by design",
            body: "We speak with owners ourselves. That means one clear point of contact and no broker fee charged by Huurbaken.",
          },
          {
            title: "People are part of every property",
            body: "A rented home is more than a building. We take existing tenancies seriously and make them part of the conversation from the beginning.",
          },
          {
            title: "Clarity at every step",
            body: "We explain what we know, what we need to learn and what could happen next, so you can make a decision at your own pace.",
          },
        ],
      },
      faq: {
        title: "Questions owners often ask.",
        description: "Answers about selling a rented home directly to Huurbaken.",
        intro:
          "Every property and situation is different. Here are a few helpful starting points; we can talk through anything specific to yours.",
        sections: [],
      },
      sell: {
        title: "Tell us about your property.",
        description: "Share a few details and Huurbaken will review your rented property enquiry.",
        intro:
          "A few details are enough to start. There is no obligation, and your existing tenants can remain in place while we talk.",
        sections: [],
      },
      privacy: {
        title: "Privacy, explained plainly.",
        description: "How the Huurbaken demo website handles property enquiries.",
        intro:
          "This fictional demonstration stores the details you submit so its administrators can review and respond to your enquiry. Please do not enter sensitive or confidential information.",
        sections: [
          {
            title: "Information collected",
            body: "The enquiry form collects property type, location, optional monthly rent, your name, email, optional phone number and any message you choose to add. It also records your consent and the time of submission.",
          },
          {
            title: "How it is used",
            body: "The information is used to review the property enquiry and contact you about it. If MailerSend is configured, it sends a receipt to you and a notification to the fictional Huurbaken team inbox.",
          },
          {
            title: "Storage and demonstration use",
            body: "Enquiries are stored in the project’s PostgreSQL database and can be viewed by authorized administrators. This is a fictional project, not a real property buying service. Do not submit real personal information to a public demo.",
          },
          {
            title: "Questions",
            body: "For this demo, use contact@huurbaken.example. The address is reserved for examples and is not a monitored mailbox.",
          },
        ],
      },
    },
    questions: [
      {
        question: "Do you buy homes that already have tenants?",
        answer:
          "Yes. Existing tenancies are central to our review. We discuss the current situation with you and treat tenants with consideration throughout.",
      },
      {
        question: "Do I pay a broker fee?",
        answer:
          "Huurbaken buys directly from owners and does not charge an estate-agent fee for making an enquiry or considering a sale.",
      },
      {
        question: "Do I need to know the exact value first?",
        answer:
          "No. Share what you know. We can explain what other information may be useful once we have spoken.",
      },
      {
        question: "How long does a sale take?",
        answer:
          "Timing depends on the property, documents and everyone involved. We will discuss a realistic next step with you rather than promise a fixed timeline.",
      },
      {
        question: "What condition should the property be in?",
        answer:
          "Tell us about it as it is. We consider rented properties in different conditions and can discuss the details together.",
      },
      {
        question: "Am I committing by sending the form?",
        answer:
          "No. The form starts a conversation only. You choose whether to continue or accept any proposal.",
      },
    ] satisfies Question[],
    form: {
      title: "A few details to get started",
      intro: "We’ll review your note and get in touch to learn more.",
      type: "Property type",
      types: ["Rented apartment", "Single-family house", "Multi-family building", "Other"],
      location: "Property location or postal code",
      rent: "Monthly rent (€)",
      name: "Your name",
      email: "Email address",
      phone: "Phone number (optional)",
      message: "Anything else we should know?",
      consentStart:
        "I agree that Huurbaken may use these details to review and respond to my enquiry. Read our",
      privacy: "privacy notice",
      submit: "Send property details",
      pending: "Sending…",
      successTitle: "Thank you. We’ve received your details.",
      successBody:
        "We’ll review your property enquiry and contact you using the details you shared.",
      error: "We could not send your enquiry just now. Please try again.",
      required: "Please complete this field.",
      invalidRent: "Enter the monthly rent as a number, for example 1250.",
      tooMany: "Too many attempts. Please wait a minute and try again.",
      invalidEmail: "Enter a valid email address.",
      consentError: "Please agree before sending your enquiry.",
      select: "Choose a property type",
      noPressure: "No obligation · No broker fee · Your details stay private",
    },
    footer: {
      note: "A direct conversation about your rented property.",
      privacy: "Privacy",
      process: "How it works",
      contact: "Contact",
      rights: "All rights reserved.",
    },
    contact: {
      office: "Fictional office",
      address: "Musterstraße 1 · 10115 Berlin · Germany",
      email: "contact@huurbaken.example",
      note: "Example contact details for this demonstration.",
    },
  },
  nl: {
    language: "Taal",
    nav: {
      process: "Zo werkt het",
      about: "Over ons",
      faq: "Veelgestelde vragen",
      sell: "Vertel over je woning",
      privacy: "Privacy",
    },
    home: {
      eyebrow: "Een directe koper van verhuurde woningen",
      title: "Jouw woning. Een helder vervolg.",
      intro:
        "Verkoop je verhuurde woning rechtstreeks aan ons. Met een persoonlijk gesprek, een duidelijk voorstel en aandacht voor je huurders.",
      primary: "Vertel over je woning",
      secondary: "Bekijk hoe het werkt",
      aside: "Een zorgvuldige verkoop, met oog voor huurders",
      trust: [
        "Geen makelaarskosten",
        "Huurders kunnen blijven",
        "Heldere, persoonlijke communicatie",
      ],
      sectionEyebrow: "Een eenvoudig en zorgvuldig proces",
      sectionTitle: "Rechtstreeks verkopen, stap voor stap.",
      steps: [
        {
          number: "01",
          title: "Deel de basis",
          body: "Vertel iets over de woning en hoe we je kunnen bereiken. Je zit nergens aan vast.",
        },
        {
          number: "02",
          title: "Bespreek de situatie",
          body: "We bekijken je informatie en stellen zo nodig vragen. Jij houdt de regie.",
        },
        {
          number: "03",
          title: "Bekijk een voorstel",
          body: "Past de woning bij ons, dan leggen we ons voorstel en de vervolgstappen duidelijk uit.",
        },
      ],
      propertyEyebrow: "Waar we naar kijken",
      propertyTitle: "Verhuurde woningen in allerlei vormen.",
      propertyIntro:
        "Van één appartement tot een heel woongebouw: vertel ons wat je bezit, dan bekijken we het zorgvuldig.",
      properties: ["Appartementen", "Eengezinswoningen", "Woongebouwen", "Andere verhuurde panden"],
      ctaTitle: "Begin met een korte kennismaking.",
      ctaBody:
        "Vertel waar de woning staat en hoe we je kunnen bereiken. Wij nemen het vanaf daar over.",
    },
    pages: {
      process: {
        title: "Rechtstreeks verkopen, helder uitgelegd.",
        description:
          "Bekijk hoe je je verhuurde woning rechtstreeks kunt verkopen, van eerste bericht tot voorstel.",
        intro:
          "Een verhuurde woning verkopen moet vanaf het eerste gesprek begrijpelijk voelen. We nemen de tijd om de woning te leren kennen, leggen uit wat de volgende stappen zijn en houden rekening met de bewoners.",
        sections: [
          {
            title: "01 · Deel de belangrijkste informatie",
            body: "Vertel ons het type woning, de locatie en iets over je situatie. Een eerste gesprek is alleen bedoeld om te kijken of we bij elkaar passen.",
          },
          {
            title: "02 · Bespreek de situatie",
            body: "We bekijken je informatie en praten over het gebouw, de huur en jouw planning. We leggen uit welke informatie ons kan helpen.",
          },
          {
            title: "03 · Bekijk een zorgvuldig voorstel",
            body: "Als we verder kunnen, doen we een duidelijk voorstel en beantwoorden we je vragen. Jij beslist of het bij je past; je hoeft niets te accepteren.",
          },
          {
            title: "04 · Spreek de vervolgstappen af",
            body: "Als je verder wilt, stemmen we de details en planning met je af. Bestaande huurcontracten horen bij dat gesprek en worden met zorg behandeld.",
          },
        ],
      },
      about: {
        title: "Goede keuzes beginnen met luisteren.",
        description: "Maak kennis met Huurbaken, een directe koper voor verhuurde woningen.",
        intro:
          "Huurbaken is een fictieve vastgoedkoper met een eenvoudig uitgangspunt: eigenaren verdienen een directe en zorgvuldige manier om verkoop te verkennen, en huurders verdienen aandacht.",
        sections: [
          {
            title: "Rechtstreeks geregeld",
            body: "We spreken zelf met eigenaren. Dat betekent één duidelijk aanspreekpunt en geen makelaarskosten die Huurbaken in rekening brengt.",
          },
          {
            title: "Mensen horen bij elke woning",
            body: "Een verhuurde woning is meer dan een gebouw. We nemen bestaande huurcontracten serieus en bespreken die vanaf het begin.",
          },
          {
            title: "Duidelijkheid bij elke stap",
            body: "We leggen uit wat we weten, wat we nog moeten uitzoeken en wat er kan volgen, zodat jij op je eigen tempo beslist.",
          },
        ],
      },
      faq: {
        title: "Veelgestelde vragen van eigenaren.",
        description:
          "Antwoorden over het rechtstreeks verkopen van een verhuurde woning aan Huurbaken.",
        intro:
          "Elke woning en situatie is anders. Dit zijn een paar handige antwoorden; we bespreken graag wat voor jou van belang is.",
        sections: [],
      },
      sell: {
        title: "Vertel ons over je woning.",
        description:
          "Deel een paar gegevens en Huurbaken bekijkt je aanvraag over een verhuurde woning.",
        intro:
          "Een paar gegevens zijn genoeg om te beginnen. Je zit nergens aan vast en je huurders kunnen gewoon blijven terwijl we praten.",
        sections: [],
      },
      privacy: {
        title: "Privacy, helder uitgelegd.",
        description:
          "Hoe deze demonstratiewebsite van Huurbaken omgaat met aanvragen over woningen.",
        intro:
          "Deze fictieve demonstratie bewaart de gegevens die je invult, zodat beheerders je aanvraag kunnen bekijken en beantwoorden. Vul geen gevoelige of vertrouwelijke informatie in.",
        sections: [
          {
            title: "Welke gegevens we verzamelen",
            body: "Het formulier vraagt om woningtype, locatie, optionele maandhuur, je naam, e-mailadres, optioneel telefoonnummer en een eventueel bericht. Ook bewaren we je toestemming en het tijdstip van inzending.",
          },
          {
            title: "Waarvoor gegevens worden gebruikt",
            body: "De gegevens worden gebruikt om je aanvraag te bekijken en er contact over op te nemen. Als MailerSend is ingesteld, ontvangt jij een bevestiging en krijgt de fictieve Huurbaken-inbox een melding.",
          },
          {
            title: "Opslag en demonstratie",
            body: "Aanvragen worden bewaard in de PostgreSQL-database van het project en zijn zichtbaar voor bevoegde beheerders. Dit is een fictief project, geen echte vastgoedkoper. Deel geen echte persoonsgegevens op een openbare demo.",
          },
          {
            title: "Vragen",
            body: "Voor deze demo kun je contact@huurbaken.example gebruiken. Dit gereserveerde voorbeeldadres wordt niet gelezen.",
          },
        ],
      },
    },
    questions: [
      {
        question: "Kopen jullie woningen waar huurders wonen?",
        answer:
          "Ja. Bestaande huurcontracten zijn een belangrijk onderdeel van onze beoordeling. We bespreken de situatie met je en houden rekening met huurders.",
      },
      {
        question: "Betaal ik makelaarskosten?",
        answer:
          "Huurbaken koopt rechtstreeks van eigenaren en rekent geen makelaarskosten voor een aanvraag of het verkennen van een verkoop.",
      },
      {
        question: "Moet ik de exacte waarde al weten?",
        answer:
          "Nee. Deel wat je weet. Na ons gesprek leggen we uit welke informatie eventueel nog helpt.",
      },
      {
        question: "Hoe lang duurt een verkoop?",
        answer:
          "Dat hangt af van de woning, documenten en betrokkenen. We bespreken een realistische volgende stap in plaats van een vaste termijn te beloven.",
      },
      {
        question: "In welke staat moet de woning zijn?",
        answer:
          "Vertel ons hoe de woning er nu bij staat. We bekijken woningen in verschillende staten en bespreken de details samen.",
      },
      {
        question: "Zit ik ergens aan vast als ik het formulier invul?",
        answer:
          "Nee. Het formulier is alleen het begin van een gesprek. Jij kiest of je verder wilt of een voorstel accepteert.",
      },
    ] satisfies Question[],
    form: {
      title: "Een paar gegevens om te beginnen",
      intro: "We bekijken je bericht en nemen contact op om meer te horen.",
      type: "Type woning",
      types: ["Verhuurd appartement", "Eengezinswoning", "Woongebouw", "Anders"],
      location: "Locatie of postcode van de woning",
      rent: "Maandelijkse huur (€)",
      name: "Je naam",
      email: "E-mailadres",
      phone: "Telefoonnummer (optioneel)",
      message: "Wat is verder goed om te weten?",
      consentStart:
        "Ik ga ermee akkoord dat Huurbaken deze gegevens gebruikt om mijn aanvraag te bekijken en te beantwoorden. Lees onze",
      privacy: "privacyverklaring",
      submit: "Verstuur woninggegevens",
      pending: "Versturen…",
      successTitle: "Bedankt, we hebben je gegevens ontvangen.",
      successBody:
        "We bekijken je aanvraag en nemen contact op via de gegevens die je hebt ingevuld.",
      error: "Je aanvraag kon niet worden verstuurd. Probeer het opnieuw.",
      required: "Vul dit veld in.",
      invalidRent: "Vul de maandhuur in als getal, bijvoorbeeld 1250.",
      tooMany: "Te veel pogingen. Wacht een minuut en probeer het opnieuw.",
      invalidEmail: "Vul een geldig e-mailadres in.",
      consentError: "Geef toestemming voordat je je aanvraag verstuurt.",
      select: "Kies een woningtype",
      noPressure: "Vrijblijvend · Geen makelaarskosten · Je gegevens blijven privé",
    },
    footer: {
      note: "Een rechtstreeks gesprek over je verhuurde woning.",
      privacy: "Privacy",
      process: "Zo werkt het",
      contact: "Contact",
      rights: "Alle rechten voorbehouden.",
    },
    contact: {
      office: "Fictief kantoor",
      address: "Musterstraße 1 · 10115 Berlijn · Duitsland",
      email: "contact@huurbaken.example",
      note: "Voorbeeldgegevens voor deze demonstratie.",
    },
  },
} as const;

export type SiteCopy = (typeof copy)[Locale];
