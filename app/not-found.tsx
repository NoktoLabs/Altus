import Link from "next/link";
import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex min-h-[70vh] flex-col items-start justify-center px-[clamp(20px,5vw,80px)] py-20">
        <div className="mb-[22px] font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/80 uppercase">
          Level 404 · Not on the directory
        </div>
        <h1 className="m-0 mb-6 font-display text-[clamp(56px,9vw,120px)] leading-[0.9] font-normal text-[#F5F1E8]">
          Wrong <span className="italic">floor</span>
        </h1>
        <p className="m-0 mb-10 max-w-[440px] text-[16px] leading-[1.65] font-light text-[#F5F1E8]/70">
          This page doesn&rsquo;t exist. Take the lift back to the lobby.
        </p>
        <Link
          href="/"
          className="rounded-[1px] bg-[#C4A06A] px-[30px] py-[15px] font-mono text-[10px] tracking-[0.22em] text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8] hover:text-[#0a0e14]"
        >
          Back to ALTUS
        </Link>
      </section>
    </PageShell>
  );
}
