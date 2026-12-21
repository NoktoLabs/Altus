import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { LoungeArt, ObservatoryArt, PoolArt } from "@/components/Illustrations";
import { AMENITIES, getAmenity } from "@/lib/amenities";

const ART = { observatory: ObservatoryArt, pool: PoolArt, lounge: LoungeArt };

export function generateStaticParams() {
  return AMENITIES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getAmenity(slug);
  if (!a) return {};
  return { title: `${a.title} — ALTUS`, description: a.body };
}

export default async function AmenityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAmenity(slug);
  if (!a) notFound();

  const Art = ART[a.art];
  const others = AMENITIES.filter((o) => o.slug !== a.slug);

  return (
    <PageShell>
      <article className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,60px)] pt-[clamp(40px,7vh,90px)] pb-[clamp(60px,10vh,120px)]">
        <Link
          href="/#sky"
          className="mb-10 inline-flex items-center gap-3 font-mono text-[9.5px] tracking-[0.22em] text-[#F5F1E8]/55 uppercase hover:text-[#F5F1E8]"
        >
          <span className="inline-block h-[8px] w-[8px] rotate-[135deg] border-r border-b border-current" />
          Sky Amenities
        </Link>

        <header className="mb-[clamp(36px,6vh,64px)] flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-[18px] font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase">
              {a.level} · {a.alt}
            </div>
            <h1 className="m-0 font-display text-[clamp(52px,8vw,120px)] leading-[0.92] font-normal text-[#F5F1E8]">
              {a.title}
            </h1>
          </div>
          <p className="m-0 max-w-[360px] text-[clamp(15px,1.4vw,17px)] leading-[1.65] font-light text-[#F5F1E8]/70">
            {a.tagline}
          </p>
        </header>

        <div className="mb-[clamp(48px,8vh,90px)] aspect-[320/132] overflow-hidden border border-[#C4A06A]/22 bg-[#0a0e14]/80">
          <Art className="block h-full w-full" />
        </div>

        <div className="mb-[clamp(56px,9vh,100px)] grid grid-cols-1 gap-[clamp(36px,6vw,90px)] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-6">
            {a.intro.map((p) => (
              <p key={p.slice(0, 24)} className="m-0 text-[clamp(15px,1.4vw,17px)] leading-[1.75] font-light text-[#F5F1E8]/75">
                {p}
              </p>
            ))}
          </div>
          <dl className="m-0 self-start">
            {a.facts.map(([k, v], i) => (
              <div
                key={k}
                className={`grid grid-cols-[120px_1fr] gap-4 border-t border-[#C4A06A]/[0.16] py-[14px] ${
                  i === a.facts.length - 1 ? "border-b" : ""
                }`}
              >
                <dt className="font-mono text-[9px] tracking-[0.18em] text-[#F5F1E8]/45 uppercase">{k}</dt>
                <dd className="m-0 text-[14px] font-light text-[#F5F1E8]/85">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="mb-[clamp(56px,9vh,100px)]">
          <div className="mb-[18px] font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase">
            On this level
          </div>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {a.features.map((f) => (
              <div key={f.title} className="border border-[#C4A06A]/[0.18] bg-[#0a0e14]/60 px-6 py-6">
                <h2 className="mt-0 mb-2 font-display text-[26px] font-normal text-[#F5F1E8]">{f.title}</h2>
                <p className="m-0 text-[14px] leading-[1.62] font-light text-[#F5F1E8]/62">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-[clamp(56px,9vh,100px)] flex flex-wrap items-center justify-between gap-8 border-y border-[#C4A06A]/[0.16] py-10">
          <div>
            <div className="mb-3 font-display text-[clamp(28px,3vw,40px)] leading-[1.05] text-[#F5F1E8]">
              See the {a.title.toLowerCase()} in person
            </div>
            <p className="m-0 text-[14px] font-light text-[#F5F1E8]/60">
              Visits include the sky deck model and the 61st-floor mock-up.
            </p>
          </div>
          <Link
            href="/book-a-visit"
            className="rounded-[1px] bg-[#C4A06A] px-[30px] py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8] hover:text-[#0a0e14]"
          >
            Book a Site Visit
          </Link>
        </section>

        <section>
          <div className="mb-[18px] font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase">
            More at the crown
          </div>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {others.map((o) => {
              const OArt = ART[o.art];
              return (
                <Link
                  key={o.slug}
                  href={`/amenities/${o.slug}`}
                  className="group flex flex-col gap-4 border border-[#C4A06A]/[0.18] bg-[#0a0e14]/60 p-5 transition-colors hover:border-[#C4A06A]/50"
                >
                  <div className="h-[120px] overflow-hidden border border-[#C4A06A]/[0.14] bg-[#0a0e14]/80">
                    <OArt className="block h-full w-full" />
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[24px] text-[#F5F1E8]">{o.title}</span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#C4A06A] uppercase">
                      {o.level} →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
