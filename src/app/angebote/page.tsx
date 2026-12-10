
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { offers, OfferCategory, OfferType } from "@/data/offers";

const categoryLabels: Record<OfferCategory, string> = {
  "psychische-gesundheit": "Psychische Gesundheit",
  familie: "Familie & Zuhause",
  schule: "Schule & Mobbing",
  freundschaft: "Freundschaft & Beziehungen",
  gewalt: "Gewalt & Übergriffe",
  andere: "Weitere Themen",
};

const typeLabels: Record<OfferType, string> = {
  telefon: "Telefon",
  online: "Online",
  "vor-ort": "Vor Ort",
  chat: "Chat",
  email: "E-Mail",
  messenger: "WhatsApp / SMS",
};

export default function AngebotePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<OfferCategory | "alle">("alle");
  const [selectedType, setSelectedType] =
    useState<OfferType | "alle">("alle");

  const filteredOffers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return offers.filter((offer) => {
      const matchesSearch =
        !query ||
        [
          offer.name,
          offer.description,
          ...offer.keywords,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        selectedCategory === "alle" ||
        offer.categories.includes(selectedCategory);

      const matchesType =
        selectedType === "alle" ||
        offer.type.includes(selectedType);

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [search, selectedCategory, selectedType]);

  return (
    <main className="min-h-screen bg-[#f7f9f8] text-[#243b35]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/"
          className="text-sm font-medium text-[#638477] hover:text-[#315f50]"
        >
          ← Zurück zur Startseite
        </Link>

        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#63a58b]">
            Unterstützungsangebote
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Finde die passende Hilfe.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#718078]">
            Entdecke Beratungsstellen und Hilfsangebote für Kinder
            und Jugendliche in ganz Deutschland.
          </p>
        </section>

        {/* Suche und Filter */}
        <section className="mt-12 rounded-2xl border border-[#e5ece8] bg-white p-6 shadow-sm">
          <div>
            <label
              htmlFor="offer-search"
              className="mb-2 block text-sm font-semibold"
            >
              Angebote durchsuchen
            </label>

            <input
              id="offer-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Suchbegriff eingeben ..."
              className="w-full rounded-xl border border-[#dce6e0] bg-[#f9fbfa] px-4 py-3 outline-none transition focus:border-[#63a58b] focus:ring-2 focus:ring-[#63a58b]/20"
            />
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category-filter"
                className="mb-2 block text-sm font-semibold"
              >
                Thema
              </label>

              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(
                    event.target.value as OfferCategory | "alle"
                  )
                }
                className="w-full rounded-xl border border-[#dce6e0] bg-white px-4 py-3 outline-none focus:border-[#63a58b]"
              >
                <option value="alle">Alle Themen</option>
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="type-filter"
                className="mb-2 block text-sm font-semibold"
              >
                Angebotsart
              </label>

              <select
                id="type-filter"
                value={selectedType}
                onChange={(event) =>
                  setSelectedType(
                    event.target.value as OfferType | "alle"
                  )
                }
                className="w-full rounded-xl border border-[#dce6e0] bg-white px-4 py-3 outline-none focus:border-[#63a58b]"
              >
                <option value="alle">Alle Angebotsarten</option>
                {Object.entries(typeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#718078]">
              {filteredOffers.length}{" "}
              {filteredOffers.length === 1 ? "Angebot" : "Angebote"} gefunden
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("alle");
                setSelectedType("alle");
              }}
              className="text-sm font-semibold text-[#477b65] hover:underline"
            >
              Filter zurücksetzen
            </button>
          </div>
        </section>

        {/* Ergebnisse */}
        <section className="mt-10">
          {filteredOffers.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredOffers.map((offer) => (
                <article
                  key={offer.id}
                  className="flex flex-col rounded-2xl border border-[#e5ece8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex flex-wrap gap-2">
                    {offer.categories.map((category) => (
                      <span
                        key={category}
                        className="rounded-full bg-[#eaf2ed] px-3 py-1 text-xs font-medium text-[#477b65]"
                      >
                        {categoryLabels[category]}
                      </span>
                    ))}
                  </div>

                  <h2 className="mt-5 text-xl font-bold">
                    {offer.name}
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-6 text-[#718078]">
                    {offer.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {offer.type.map((type) => (
                      <span
                        key={type}
                        className="rounded-lg bg-[#f2f5f3] px-3 py-1.5 text-xs text-[#52665d]"
                      >
                        {typeLabels[type]}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-[#e5ece8] pt-4 text-sm text-[#718078]">
                    <p>
                      Alter: {offer.minAge}–{offer.maxAge} Jahre
                    </p>
                    <p className="mt-1">
                      {offer.free ? "Kostenlos" : "Kostenpflichtig"}
                      {" · "}
                      {offer.anonymous ? "Anonym möglich" : "Nicht anonym"}
                    </p>
                  </div>

                  {offer.website && (
                    <a
                      href={offer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center font-semibold text-[#477b65] hover:underline"
                    >
                      Zur Website →
                    </a>
                  )}

                  <p className="mt-3 text-xs text-[#89958e]">
                    {offer.verificationStatus === "verified"
                      ? `Geprüft${offer.lastVerified ? `: ${offer.lastVerified}` : ""}`
                      : "Noch nicht überprüft"}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#dce6e0] bg-white px-6 py-16 text-center">
              <h2 className="text-xl font-semibold">
                Keine Angebote gefunden
              </h2>
              <p className="mt-3 text-[#718078]">
                Versuche einen anderen Suchbegriff oder ändere deine Filter.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
