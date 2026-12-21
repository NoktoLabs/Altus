import Link from "next/link";
import { AUTHOR } from "@/lib/site";

/** Header + footer frame for the standalone pages (booking, brochure, 404). */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div
        className="pointer-events-none fixed inset-0 print:hidden"
        style={{
          background:
            "radial-gradient(80% 60% at 85% 0%, rgba(196,160,106,.14) 0%, rgba(10,14,20,0) 62%), radial-gradient(70% 60% at 0% 100%, rgba(122,31,43,.18) 0%, rgba(10,14,20,0) 70%)",
        }}
      />

      <header className="sticky top-0 z-50 flex h-[66px] items-center justify-between border-b border-[#C4A06A]/[0.16] bg-[#0a0e14]/80 px-[clamp(18px,4vw,44px)] backdrop-blur-[14px] print:hidden">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-2xl leading-none tracking-[0.14em] text-[#F5F1E8]">
            ALTUS
          </span>
          <span className="hidden font-mono text-[8.5px] tracking-[0.24em] text-[#F5F1E8]/42 uppercase sm:inline">
            by Meridian Studio
          </span>
        </Link>
        <nav className="flex items-center gap-[clamp(14px,2.4vw,34px)] font-mono text-[9.5px] tracking-[0.18em] uppercase">
          <Link href="/" className="text-[#F5F1E8]/62 hover:text-[#F5F1E8]">
            Home
          </Link>
          <Link href="/brochure" className="text-[#F5F1E8]/62 hover:text-[#F5F1E8]">
            Brochure
          </Link>
          <Link
            href="/book-a-visit"
            className="whitespace-nowrap rounded-[1px] bg-[#C4A06A] px-4 py-[9px] text-[#0a0e14] transition-colors hover:bg-[#F5F1E8] hover:text-[#0a0e14]"
          >
            Book a Visit
          </Link>
        </nav>
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#C4A06A]/[0.16] px-[clamp(20px,5vw,80px)] py-7 font-mono text-[9px] tracking-[0.2em] text-[#F5F1E8]/45 uppercase print:hidden">
        <span>Meridian Studio · ALTUS · Fictional development</span>
        <span>Designed by {AUTHOR}</span>
      </footer>
    </div>
  );
}
