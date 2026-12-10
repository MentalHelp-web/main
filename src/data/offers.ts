
export type OfferCategory =
  | "psychische-gesundheit"
  | "familie"
  | "schule"
  | "freundschaft"
  | "gewalt"
  | "andere";

export type OfferType =
  | "telefon"
  | "online"
  | "vor-ort"
  | "chat"
  | "email"
  | "messenger";

export type VerificationStatus =
  | "verified"
  | "unverified";

export interface Offer {
  id: string;
  name: string;
  description: string;

  categories: OfferCategory[];
  keywords: string[];

  type: OfferType[];

  federalStates: string[];
  nationwide: boolean;

  minAge?: number;
  maxAge?: number;

  free: boolean;
  anonymous?: boolean;

  website?: string;
  phone?: string;
  email?: string;
  availability?: string;

  verificationStatus: VerificationStatus;
  lastVerified?: string;
  sourceUrl?: string;
}

export const offers: Offer[] = [
  {
    id: "nummer-gegen-kummer",
    name: "Nummer gegen Kummer",
    description:
      "Kostenlose und anonyme Beratung für Kinder und Jugendliche bei Sorgen, Ängsten, Problemen in der Familie, Schule oder mit Freunden.",
    categories: [
      "psychische-gesundheit",
      "familie",
      "schule",
      "freundschaft",
    ],
    keywords: [
      "Sorgen",
      "Ängste",
      "Stress",
      "Mobbing",
      "Liebeskummer",
      "Probleme",
    ],
    type: ["telefon", "chat", "email"],
    federalStates: [],
    nationwide: true,
    free: true,
    anonymous: true,
    website: "https://www.nummergegenkummer.de/kinder-und-jugendberatung/",
    phone: "116 111",
    availability:
      "Telefon: Mo–Sa 14–20 Uhr. Chat: Mo–Do 14–20 Uhr. Nachrichten per Mail jederzeit möglich.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl:
      "https://www.nummergegenkummer.de/kinder-und-jugendberatung/",
  },
  {
    id: "krisenchat",
    name: "krisenchat",
    description:
      "Kostenlose und vertrauliche psychosoziale Beratung für Kinder, Jugendliche und junge Erwachsene in schwierigen Situationen und Krisen.",
    categories: [
      "psychische-gesundheit",
      "familie",
      "freundschaft",
      "gewalt",
      "schule",
    ],
    keywords: [
      "Krise",
      "Angst",
      "Depression",
      "Einsamkeit",
      "Liebeskummer",
      "WhatsApp",
      "SMS",
    ],
    type: ["chat", "messenger"],
    federalStates: [],
    nationwide: true,
    maxAge: 24,
    free: true,
    anonymous: true,
    website: "https://krisenchat.de/",
    availability: "Rund um die Uhr, 24 Stunden täglich, auch an Feiertagen.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl: "https://familienportal.de/familienportal/lebenslagen/krise-und-konflikt/hilfe-kinder-jugendliche-notlagen/",
  },
  {
    id: "jugendnotmail",
    name: "JugendNotmail",
    description:
      "Vertrauliche und kostenlose Online-Beratung für Kinder, Jugendliche und junge Erwachsene bei persönlichen Problemen und belastenden Situationen.",
    categories: [
      "psychische-gesundheit",
      "familie",
      "schule",
      "freundschaft",
    ],
    keywords: [
      "Depression",
      "Angst",
      "Mobbing",
      "Familienkonflikte",
      "Liebeskummer",
      "Einsamkeit",
    ],
    type: ["chat", "email", "online"],
    federalStates: [],
    nationwide: true,
    maxAge: 24,
    free: true,
    anonymous: true,
    website: "https://jugendnotmail.de/",
    availability:
      "E-Mail-Erstantwort in der Regel innerhalb von 48 Stunden. Chat ebenfalls verfügbar.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl: "https://jugendnotmail.de/faq/",
  },
  {
    id: "bke-jugendberatung",
    name: "bke-Jugendberatung",
    description:
      "Kostenlose und anonyme Online-Beratung durch Fachkräfte. Jugendliche können sich in Einzelchats, Gruppenchats, Foren und per Mail austauschen.",
    categories: [
      "psychische-gesundheit",
      "familie",
      "schule",
      "freundschaft",
    ],
    keywords: [
      "Beratung",
      "Familie",
      "Mobbing",
      "Stress",
      "Probleme",
      "Konflikte",
    ],
    type: ["chat", "email", "online"],
    federalStates: [],
    nationwide: true,
    minAge: 14,
    maxAge: 21,
    free: true,
    anonymous: true,
    website: "https://www.bke-beratung.de/jugendberatung/onlineberatung",
    availability:
      "Erste Antwort auf Mailanfragen spätestens innerhalb von 48 Stunden an Werktagen. Chatangebote teilweise mit festen Terminen.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl:
      "https://www.bke-beratung.de/jugendberatung/onlineberatung",
  },
  {
    id: "juuuport",
    name: "JUUUPORT",
    description:
      "Vertrauliche und kostenlose Online-Beratung durch speziell geschulte Jugendliche und junge Erwachsene bei Problemen im Internet.",
    categories: [
      "schule",
      "freundschaft",
      "gewalt",
      "andere",
    ],
    keywords: [
      "Cybermobbing",
      "Internet",
      "Soziale Medien",
      "Belästigung",
      "Abzocke",
      "Datenschutz",
    ],
    type: ["online"],
    federalStates: [],
    nationwide: true,
    free: true,
    website: "https://www.juuuport.de/hilfe/beratung",
    availability:
      "Antwort auf eine Anfrage normalerweise innerhalb von zwei Tagen.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl: "https://www.juuuport.de/hilfe/beratung",
  },
  {
    id: "telefonseelsorge",
    name: "TelefonSeelsorge",
    description:
      "Kostenlose und anonyme Beratung für Menschen in schwierigen Lebenssituationen. Telefonisch, per Chat oder E-Mail.",
    categories: [
      "psychische-gesundheit",
      "familie",
      "freundschaft",
      "andere",
    ],
    keywords: [
      "Krise",
      "Sorgen",
      "Einsamkeit",
      "Belastung",
      "Gespräch",
    ],
    type: ["telefon", "chat", "email"],
    federalStates: [],
    nationwide: true,
    free: true,
    anonymous: true,
    website: "https://www.telefonseelsorge.de/",
    phone: "116 123",
    availability:
      "Telefon: rund um die Uhr. Chat und E-Mail: Registrierung erforderlich; E-Mail-Antwort normalerweise innerhalb von 72 Stunden.",
    verificationStatus: "verified",
    lastVerified: "2026-12-10",
    sourceUrl: "https://www.telefonseelsorge.de/telefon/",
  },
];
