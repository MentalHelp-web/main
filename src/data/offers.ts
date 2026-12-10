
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
  | "email";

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

  minAge: number;
  maxAge: number;

  free: boolean;
  anonymous: boolean;

  website?: string;
  phone?: string;
  email?: string;

  verificationStatus: VerificationStatus;
  lastVerified?: string;
  sourceUrl?: string;
}

export const offers: Offer[] = [];
