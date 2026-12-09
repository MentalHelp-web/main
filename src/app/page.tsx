
import Link from "next/link";

const categories = [
  {
    title: "Psychische Belastungen",
    description: "Hilfe bei Stress, Überforderung, Ängsten und anderen Belastungen.",
    icon: "♡",
  },
  {
    title: "Familie & Zuhause",
    description: "Unterstützung bei Konflikten, Problemen und schwierigen Situationen.",
    icon: "⌂",
  },
  {
    title: "Schule & Mobbing",
    description: "Anlaufstellen bei schulischem Druck, Ausgrenzung und Mobbing.",
    icon: "✎",
  },
  {
    title: "Freundschaft & Beziehungen",
    description: "Wenn Freundschaften, Beziehungen oder soziale Kontakte belasten.",
    icon: "♡",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9f8] text-[#243b35]">
      <header className="border-b border-[#e5ece8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            MentalHelp<span className="text-[#63a58b]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link href="/angebote" className="hover:text-[#63a58b]">
              Hilfsangebote
            </Link>
            <Link href="/themen" className="hover:text-[#63a58b]">
              Themen
            </Link>
            <Link href="/soforthilfe" className="hover:text-[#63a58b]">
              Soforthilfe
            </Link>
            <Link href="/ueber-uns" className="hover:text-[#63a58b]">
              Über uns
            </Link>
          </nav>

          <Link
            href="/angebote"
            className="rounded-full bg-[#315f50] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244b3e]"
          >
            Hilfe finden
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#eaf2ed]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#548b72]">
              Du musst nicht alles allein schaffen.
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Hilfe finden.
              <br />
              Nicht allein sein.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-[#64766e]">
              MentalHelp zeigt dir Anlaufstellen und Beratungsangebote für
              junge Menschen. Verständlich, kostenlos auffindbar und
              deutschlandweit.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/angebote"
                className="rounded-full bg-[#315f50] px-7 py-4 font-semibold text-white transition hover:bg-[#244b3e]"
              >
                Hilfsangebote entdecken
              </Link>

              <Link
                href="/soforthilfe"
                className="rounded-full border border-[#b8cec1] bg-white px-7 py-4 font-semibold text-[#315f50] transition hover:bg-[#f5faf6]"
              >
                Soforthilfe
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-[3rem] bg-[#d5e6db] p-10">
              <div className="absolute left-8 top-10 h-20 w-20 rounded-full bg-[#b5d1bf]" />
              <div className="absolute bottom-12 right-10 h-28 w-28 rounded-full bg-[#c0daca]" />
              <div className="relative rounded-[2rem] bg-white p-12 text-center shadow-sm">
                <div className="text-6xl text-[#63a58b]">♡</div>
                <p className="mt-5 text-xl font-semibold">Du bist wichtig.</p>
                <p className="mt-2 text-sm text-[#718078]">
                  Und Unterstützung ist möglich.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#63a58b]">
            Orientierung finden
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Was beschäftigt dich?
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#718078]">
            Es gibt unterschiedliche Gründe, sich Unterstützung zu suchen.
            Hier findest du passende Themenbereiche und Anlaufstellen.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              href="/angebote"
              className="group rounded-3xl border border-[#e5ece8] bg-white p-7 transition hover:-translate-y-1 hover:border-[#b8cec1] hover:shadow-lg"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf2ed] text-2xl text-[#548b72]">
                {category.icon}
              </div>
              <h3 className="text-lg font-bold">{category.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#718078]">
                {category.description}
              </p>
              <p className="mt-6 text-sm font-semibold text-[#548b72]">
                Angebote entdecken →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#315f50] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c5e1d0]">
              Du brauchst gerade Unterstützung?
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Du musst nicht warten, um Hilfe zu bekommen.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#d8e8df]">
              Wenn du dich in einer akuten Krise befindest, findest du hier
              Informationen zu direkten Anlaufstellen.
            </p>
          </div>

          <Link
            href="/soforthilfe"
            className="shrink-0 rounded-full bg-white px-7 py-4 font-semibold text-[#315f50] transition hover:bg-[#eaf2ed]"
          >
            Soforthilfe finden
          </Link>
        </div>
      </section>

      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 text-sm text-[#718078] md:flex-row">
          <p>© {new Date().getFullYear()} MentalHelp</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/ueber-uns">Über uns</Link>
            <Link href="/kontakt">Kontakt</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/impressum">Impressum</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
