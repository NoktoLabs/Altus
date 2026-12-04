import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import PrintButton from "@/components/PrintButton";
import { ObservatoryArt, PoolArt, LoungeArt, SitePlan } from "@/components/Illustrations";
import { ADDRESS, HOURS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brochure — ALTUS",
  description:
    "The ALTUS brochure: sky amenities, residences, the Mid-Sky Club, the site and pricing for a 61-floor concept tower.",
};

const KEY_FIGURES = [
  ["61", "Floors"],
  ["214 m", "Height"],
  ["03", "Towers"],
  ["6.40", "Acres"],
  ["184", "Residences"],
  ["$3.6M", "Onward"],
];

const ZONES = [
  {
    floors: "L58 — L61",
    title: "Sky Amenities",
    body: "The top four plates belong to every resident: an observatory deck at the crown, an infinity pool on L60 and a double-height sky lounge for private dining.",
  },
  {
    floors: "L12 — L57",
    title: "The Residences",
    body: "46 residential plates with four corner apartments each. Every home arrives at its own private lift lobby, with no shared corridor.",
  },
  {
    floors: "L08 — L11",
    title: "Mid-Sky Club",
    body: "48,000 sq ft over four levels: fitness floor, spa and hammam, a 40-seat private theatre and a business centre.",
  },
  {
    floors: "L00 — L07",
    title: "The Foundation",
    body: "Arrival court, landscaped podium gardens and five levels of parking, set back on six acres so the ground stays open.",
  },
];

const SPECS = [
  ["Configuration", "4 bedrooms + study"],
  ["Interior area", "3,400 — 3,520 sq ft"],
  ["Apartments per floor", "4 (one per corner)"],
  ["Ceiling height", "3.4 m clear"],
  ["Lift", "Private lift to each residence"],
  ["Glazing", "Floor-to-ceiling, low-iron double glazing"],
  ["Flooring", "Honed travertine and oak"],
  ["Kitchen", "Island kitchen with separate scullery"],
  ["Climate", "Four-pipe fan coil, per-room control"],
  ["Parking", "3 bays per residence + EV charging"],
];

const PRICING = [
  { band: "Low residences", floors: "L12 — L25", from: "$3.6M" },
  { band: "Mid residences", floors: "L26 — L42", from: "$4.4M" },
  { band: "High residences", floors: "L43 — L57", from: "$5.3M" },
];

const COMMUTES = [
  ["3 min", "Harbour Expressway · Exit 9"],
  ["6 min", "Northgate Metro terminal"],
  ["12 min", "Tech Park · University campus"],
  ["25 min", "International airport"],
];

const label = "font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase";
const h2 = "mt-0 mb-8 font-display text-[clamp(36px,5vw,64px)] leading-[1] font-normal text-[#F5F1E8]";

export default function BrochurePage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-[1100px] px-[clamp(20px,5vw,60px)] pt-[clamp(48px,9vh,110px)] pb-[clamp(60px,10vh,120px)]">
        {/* Cover */}
        <header className="mb-[clamp(60px,10vh,110px)]">
          <div className={`${label} mb-[22px]`}>Meridian Studio · Residential Brochure</div>
          <h1 className="m-0 font-display text-[clamp(80px,15vw,200px)] leading-[0.85] font-normal tracking-[0.02em] text-[#F5F1E8]">
            ALTUS
          </h1>
          <p className="mt-8 mb-10 max-w-[520px] text-[clamp(15px,1.5vw,18px)] leading-[1.65] font-light text-[#F5F1E8]/72">
            Sixty-one floors above the harbour. A vertical address of glass
            and stone, read from the crown down.
          </p>
          <div className="flex flex-wrap items-center gap-[26px] print:hidden">
            <PrintButton />
            <Link
              href="/book-a-visit"
              className="border-b border-[#7A1F2B]/90 py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#F5F1E8] uppercase hover:border-[#C4A06A]"
            >
              Book a Site Visit
            </Link>
          </div>

          <dl className="m-0 mt-14 grid grid-cols-2 gap-px border border-[#C4A06A]/[0.18] bg-[#C4A06A]/[0.18] sm:grid-cols-3 lg:grid-cols-6">
            {KEY_FIGURES.map(([v, k]) => (
              <div key={k} className="bg-[#0a0e14] px-5 py-5">
                <dd className="m-0 font-display text-[30px] leading-none text-[#F5F1E8]">{v}</dd>
                <dt className="mt-2 font-mono text-[8.5px] tracking-[0.2em] text-[#F5F1E8]/45 uppercase">
                  {k}
                </dt>
              </div>
            ))}
          </dl>
        </header>

        {/* Tower zones */}
        <section className="mb-[clamp(60px,10vh,110px)] break-inside-avoid">
          <div className={`${label} mb-[18px]`}>01 · Crown to ground</div>
          <h2 className={h2}>The Tower</h2>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {ZONES.map((z) => (
              <div key={z.title} className="border border-[#C4A06A]/[0.18] bg-[#0a0e14]/60 px-6 py-6">
                <div className="mb-5 font-mono text-[9px] tracking-[0.2em] text-[#C4A06A]/85">
                  {z.floors}
                </div>
                <h3 className="mt-0 mb-2 font-display text-[27px] font-normal text-[#F5F1E8]">
                  {z.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.62] font-light text-[#F5F1E8]/62">{z.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Amenities illustrations */}
        <section className="mb-[clamp(60px,10vh,110px)] break-inside-avoid">
          <div className={`${label} mb-[18px]`}>02 · Floors 58 — 61</div>
          <h2 className={h2}>Sky Amenities</h2>
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {[
              { Art: ObservatoryArt, t: "Observatory Deck", l: "L61 · 214 m" },
              { Art: PoolArt, t: "Infinity Pool", l: "L60 · 210 m" },
              { Art: LoungeArt, t: "Sky Lounge", l: "L58 — 59 · 203 m" },
            ].map(({ Art, t, l }) => (
              <figure key={t} className="m-0 border border-[#C4A06A]/[0.18] bg-[#0a0e14]/60 p-4">
                <div className="h-[150px] overflow-hidden border border-[#C4A06A]/[0.14] bg-[#0a0e14]/80">
                  <Art className="block h-full w-full" />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-[22px] text-[#F5F1E8]">{t}</span>
                  <span className="font-mono text-[8.5px] tracking-[0.16em] text-[#C4A06A]/80">{l}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Specification */}
        <section className="mb-[clamp(60px,10vh,110px)] break-inside-avoid">
          <div className={`${label} mb-[18px]`}>03 · Floors 12 — 57</div>
          <h2 className={h2}>Residence Specification</h2>
          <dl className="m-0 grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
            {SPECS.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[minmax(140px,0.8fr)_1fr] gap-4 border-t border-[#C4A06A]/[0.16] py-[15px]"
              >
                <dt className="font-mono text-[9px] tracking-[0.18em] text-[#F5F1E8]/45 uppercase">{k}</dt>
                <dd className="m-0 text-[14px] font-light text-[#F5F1E8]/80">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Pricing */}
        <section className="mb-[clamp(60px,10vh,110px)] break-inside-avoid">
          <div className={`${label} mb-[18px]`}>04 · Indicative pricing</div>
          <h2 className={h2}>Pricing</h2>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-3">
            {PRICING.map((p) => (
              <div key={p.band} className="border border-[#C4A06A]/[0.18] bg-[#0a0e14]/60 px-6 py-6">
                <div className="mb-6 font-mono text-[9px] tracking-[0.2em] text-[#C4A06A]/85">{p.floors}</div>
                <div className="font-mono text-[8.5px] tracking-[0.2em] text-[#F5F1E8]/45 uppercase">From</div>
                <div className="mb-2 font-display text-[44px] leading-none text-[#F5F1E8]">{p.from}</div>
                <div className="text-[14px] font-light text-[#F5F1E8]/62">{p.band}</div>
              </div>
            ))}
          </div>
          <p className="mt-5 mb-0 font-mono text-[8.5px] leading-[1.9] tracking-[0.14em] text-[#F5F1E8]/35 uppercase">
            Payment plan: 10% on reservation · 20% at structure · 70% on handover
          </p>
        </section>

        {/* Location */}
        <section className="mb-[clamp(60px,10vh,110px)] break-inside-avoid">
          <div className={`${label} mb-[18px]`}>05 · Level 00</div>
          <h2 className={h2}>Location</h2>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mt-0 mb-8 text-[15px] leading-[1.65] font-light text-[#F5F1E8]/70">
                Harbour Quarter, Northgate — where the old docks meet the new
                business district.
              </p>
              {COMMUTES.map(([t, p], i) => (
                <div
                  key={t}
                  className={`grid grid-cols-[64px_1fr] gap-4 border-t border-[#C4A06A]/[0.16] py-[15px] ${
                    i === COMMUTES.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="font-mono text-[12px] text-[#C4A06A]">{t}</span>
                  <span className="text-[14px] font-light text-[#F5F1E8]/68">{p}</span>
                </div>
              ))}
            </div>
            <div className="border border-[#C4A06A]/22 bg-[#0a0e14]/92">
              <SitePlan className="block h-auto w-full" />
            </div>
          </div>
        </section>

        {/* Visit */}
        <section className="break-inside-avoid border-t border-[#C4A06A]/[0.16] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <div className={`${label} mb-[14px]`}>Experience centre</div>
              <div className="font-display text-[30px] text-[#F5F1E8]">{ADDRESS.line}</div>
              <div className="mt-2 font-mono text-[9px] tracking-[0.14em] text-[#F5F1E8]/45">
                {ADDRESS.area} · {HOURS}
              </div>
            </div>
            <Link
              href="/book-a-visit"
              className="rounded-[1px] bg-[#C4A06A] px-[30px] py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8] hover:text-[#0a0e14] print:hidden"
            >
              Book a Site Visit
            </Link>
          </div>
          <p className="mt-10 mb-0 font-mono text-[8px] leading-[1.9] tracking-[0.18em] text-[#F5F1E8]/30 uppercase">
            ALTUS and Meridian Studio are fictional. All names, places, figures
            and renders are illustrative.
          </p>
        </section>
      </article>
    </PageShell>
  );
}
