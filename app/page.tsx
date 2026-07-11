import { NetField } from "@/components/net-field";
import { RopeDivider } from "@/components/rope-divider";
import { NetCell } from "@/components/net-cell";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionInit } from "@/components/motion-init";
import {
  IconBoat,
  IconOctopus,
  IconOlive,
  IconWave,
  IconFlame,
  IconHouses,
  IconRopeKnot,
  IconPizza,
  IconFish,
  IconAnchor,
} from "@/components/icons";

const FACTS = [
  { icon: IconBoat, label: "Ribarska luka", text: "Konoba stoji uz gat, tik do vezova gdje barke počivaju cijelu noć." },
  { icon: IconHouses, label: "Bez automobila", text: "Prvić je jedan od hrvatskih otoka bez cestovnog prometa — do svega se hoda." },
  { icon: IconOlive, label: "Maslinici", text: "Kamene terase iznad sela obrasle su starim maslinama." },
  { icon: IconWave, label: "Kameni put uz more", text: "Uska riva i kamene uličice vode od trajektne luke ravno do trga." },
];

const MENU = [
  {
    icon: IconOctopus,
    name: "Peka od hobotnice",
    note: "priprema se ispod peke, naruči se unaprijed",
  },
  {
    icon: IconFlame,
    name: "Peka od mesa",
    note: "polagano pečenje ispod peke, naruči se unaprijed",
  },
  {
    icon: IconPizza,
    name: "Napuljska pizza",
    note: "iz peći, klasika konobe",
  },
  {
    icon: IconFish,
    name: "Svježa riba dana",
    note: "ulov ovisi o danu i moru",
  },
  {
    icon: IconAnchor,
    name: "Škampi i plodovi mora",
    note: "domaći način pripreme",
  },
  {
    icon: IconRopeKnot,
    name: "Dobrada",
    note: "dalmatinski specijalitet iznutrica",
  },
];

const GALLERY = [
  { icon: IconBoat, caption: "Vez pred konobom" },
  { icon: IconHouses, caption: "Kamene fasade Šepurina" },
  { icon: IconOlive, caption: "Maslinici nad selom" },
  { icon: IconOctopus, caption: "Hobotnica za peku" },
  { icon: IconWave, caption: "Riva uz otvoreno more" },
  { icon: IconRopeKnot, caption: "Mreže na suncu" },
];

export default function Home() {
  return (
    <>
      <NetField />
      <MotionInit />
      <SiteHeader />

      <main className="flex-1 pt-28">
        {/* INTRO — the first catch in the net: name, place, hours, call. */}
        <section id="pocetak" className="mx-auto max-w-6xl px-6 pb-16 pt-6">
          <div className="text-label mb-6 text-muted-foreground">Trg 2 · Prvić Šepurine · otok Prvić</div>
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-stretch md:justify-center">
            <NetCell shape="diamond" className="net-reveal sway-cell h-[22rem] w-[22rem] shrink-0 md:h-[26rem] md:w-[26rem]">
              <span className="font-display text-4xl italic leading-none text-foreground md:text-5xl">
                Konoba
                <br />
                Bare
              </span>
              <p className="mt-3 text-sm text-muted-foreground">
                Peka, riba i pizza na glavnom trgu ribarskog sela
              </p>
              <a
                href="#jelovnik"
                className="rope-underline text-label mt-4 text-sea-deep"
              >
                Pogledaj jelovnik
              </a>
            </NetCell>

            <div className="flex flex-row flex-wrap items-center justify-center gap-6 md:flex-col md:justify-center">
              <NetCell shape="rhombus" className="net-reveal h-32 w-56">
                <span className="text-label text-muted-foreground">Radno vrijeme</span>
                <span className="mt-1 text-sm text-foreground">Pon–Sub 07–23h</span>
                <span className="text-sm text-foreground">Ned 08–23h</span>
              </NetCell>
              <NetCell shape="rhombus" className="net-reveal h-32 w-56">
                <span className="text-label text-muted-foreground">Rezervacije</span>
                <a href="tel:+38522448094" className="mt-1 text-sm text-foreground">
                  +385 22 448 094
                </a>
              </NetCell>
            </div>
          </div>
        </section>

        <RopeDivider />

        {/* OTOK — real, verified village character. */}
        <section id="otok" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-12 max-w-2xl">
            <span className="text-label text-muted-foreground">Otok Prvić</span>
            <h2 className="mt-3 font-display text-3xl italic text-foreground md:text-4xl">
              Selo bez automobila, na dohvat mora
            </h2>
            <p className="mt-4 text-foreground/80">
              Šepurine je malo ribarsko naselje na zapadnoj strani otoka Prvića, s lukom u samom
              središtu sela. Konoba Bare nalazi se na Trgu 2, uz kamene kuće s crijepom i uske
              uličice koje vode do rive.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {FACTS.map((f, i) => (
              <NetCell
                key={f.label}
                shape="rhombus"
                className={`net-reveal h-44 w-full ${i % 2 === 1 ? "md:translate-y-8" : ""}`}
              >
                <f.icon className="h-8 w-8 text-sea-deep" />
                <span className="mt-2 text-sm font-medium text-foreground">{f.label}</span>
                <span className="mt-1 text-xs leading-snug text-muted-foreground">{f.text}</span>
              </NetCell>
            ))}
          </div>
        </section>

        <RopeDivider label="Jelovnik" />

        {/* JELOVNIK — dishes caught in the net, staggered like real mesh. */}
        <section id="jelovnik" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="text-label text-muted-foreground">Iz konobe</span>
              <h2 className="mt-3 font-display text-3xl italic text-foreground md:text-4xl">Jelovnik</h2>
            </div>
            <p className="text-sm text-muted-foreground">Okvirna cijena: 9–23 € po osobi</p>
          </div>
          <p className="mb-10 text-sm text-terracotta">
            Peku (meso i hobotnicu) potrebno je naručiti unaprijed telefonom.
          </p>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map((m, i) => (
              <NetCell
                key={m.name}
                shape="rhombus"
                className={`net-reveal h-48 w-full ${i % 3 === 1 ? "lg:translate-y-10" : ""}`}
              >
                <m.icon className="h-9 w-9 text-terracotta" />
                <span className="mt-3 font-display text-lg italic text-foreground">{m.name}</span>
                <span className="mt-1 text-xs leading-snug text-muted-foreground">{m.note}</span>
              </NetCell>
            ))}
          </div>
        </section>

        <RopeDivider label="Galerija" />

        {/* GALERIJA — illustrated catches, since no licensed photography exists yet. */}
        <section id="galerija" className="mx-auto max-w-6xl px-6 py-16">
          <span className="text-label text-muted-foreground">Ambijent</span>
          <h2 className="mt-3 font-display text-3xl italic text-foreground md:text-4xl">Selo, luka, konoba</h2>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3">
            {GALLERY.map((g, i) => (
              <div key={g.caption} className="flex flex-col items-center">
                <NetCell
                  shape="diamond"
                  className={`net-reveal sway-cell h-40 w-40 md:h-48 md:w-48 ${i % 2 === 1 ? "md:translate-y-6" : ""}`}
                >
                  <g.icon className="h-10 w-10 text-sea-deep" />
                </NetCell>
                <span className="text-label mt-3 text-center text-muted-foreground">{g.caption}</span>
              </div>
            ))}
          </div>
        </section>

        <RopeDivider label="Kontakt" />

        {/* KONTAKT — tied off at the bottom of the net. */}
        <section id="kontakt" className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-stretch md:justify-between">
            <div className="max-w-md">
              <span className="text-label text-muted-foreground">Dođite</span>
              <h2 className="mt-3 font-display text-3xl italic text-foreground md:text-4xl">
                Nađemo se na trgu
              </h2>
              <p className="mt-4 text-foreground/80">
                Konoba Bare, Trg 2, Prvić Šepurine, otok Prvić. Do sela se dolazi trajektom ili
                katamaranom iz Vodica ili Šibenika.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+38522448094"
                  className="text-label rounded-full bg-terracotta px-6 py-3 text-card"
                >
                  Nazovi: +385 22 448 094
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Konoba+Bare+Trg+2+Prvi%C4%87+%C5%A0epurine"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-label rounded-full border-2 border-rope px-6 py-3 text-foreground hover:border-sea-deep"
                >
                  Upute za dolazak
                </a>
              </div>
            </div>

            <NetCell shape="diamond" className="net-reveal h-64 w-64 shrink-0">
              <span className="text-label text-muted-foreground">Radno vrijeme</span>
              <span className="mt-2 text-sm text-foreground">Ponedjeljak–Subota</span>
              <span className="text-sm text-foreground">07:00–23:00</span>
              <span className="mt-2 text-sm text-foreground">Nedjelja</span>
              <span className="text-sm text-foreground">08:00–23:00</span>
            </NetCell>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
