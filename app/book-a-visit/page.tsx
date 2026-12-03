import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import BookingForm from "@/components/BookingForm";
import { ADDRESS, HOURS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Visit — ALTUS",
  description:
    "Book a site visit or a private viewing of the 61st-floor mock-up at the ALTUS experience centre.",
};

const DETAILS = [
  { label: "Experience centre", value: ADDRESS.line, sub: ADDRESS.area },
  { label: "Open", value: HOURS, sub: "Last viewing 17:30" },
  { label: "Duration", value: "60 minutes", sub: "Walkthrough + sky deck" },
];

export default function BookAVisitPage() {
  return (
    <PageShell>
      <section className="px-[clamp(20px,5vw,80px)] pt-[clamp(48px,9vh,110px)] pb-[clamp(60px,10vh,120px)]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[clamp(36px,6vw,96px)] lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="mb-[22px] font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase">
              Level 00 · Arrival Court
            </div>
            <h1 className="m-0 mb-6 font-display text-[clamp(48px,7vw,96px)] leading-[0.92] font-normal text-[#F5F1E8]">
              Book a <span className="italic">Visit</span>
            </h1>
            <p className="m-0 mb-10 max-w-[440px] text-[clamp(15px,1.4vw,17px)] leading-[1.65] font-light text-[#F5F1E8]/70 text-pretty">
              Walk the full-scale 61st-floor mock-up, ride to the sky deck
              model and sit down with a residence advisor. Choose a slot and
              we&rsquo;ll hold it for you.
            </p>

            <div className="flex flex-col">
              {DETAILS.map((d, i) => (
                <div
                  key={d.label}
                  className={`border-t border-[#C4A06A]/[0.16] py-[18px] ${
                    i === DETAILS.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="mb-2 font-mono text-[8.5px] tracking-[0.22em] text-[#F5F1E8]/40 uppercase">
                    {d.label}
                  </div>
                  <div className="font-display text-2xl text-[#F5F1E8]">{d.value}</div>
                  <div className="mt-[6px] font-mono text-[9px] tracking-[0.14em] text-[#F5F1E8]/45">
                    {d.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BookingForm />
        </div>
      </section>
    </PageShell>
  );
}
