"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer rounded-[1px] bg-[#C4A06A] px-[30px] py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8]"
    >
      Download as PDF
    </button>
  );
}
