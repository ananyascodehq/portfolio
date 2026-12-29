import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Ananya Kannan" };

export default function NotFound() {
  return (
    <section className="min-h-svh px-6 md:px-12 flex items-center bg-[#0A0A0A] text-[#EDEDED]">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="font-bold text-5xl md:text-7xl tracking-tight text-balance">
          This page <br />
          <span className="font-serif italic font-normal">doesn&apos;t exist.</span>
        </h1>
        <p className="text-lg text-[#EDEDED]/70 mt-6">The link may be old or mistyped.</p>
        <Link
          href="/"
          className="inline-block mt-10 px-7 py-3.5 bg-[#FAFAFA] text-[#0A0A0A] rounded-full text-base font-medium whitespace-nowrap hover:bg-[#D4D4D4] active:scale-[0.97] transition-[background-color,transform] duration-150 ease-snap"
        >
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
