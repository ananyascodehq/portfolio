import { ArrowUpRight } from "lucide-react";

/** Current initiative: all detail is visible, nothing is gated behind hover. */
export default function FeaturedInitiative() {
  return (
    <div className="relative flex flex-col mt-12 w-full md:w-3/4 bg-black/5 p-6 rounded-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 bg-[var(--color-accent-ink)] rounded-full" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-ink)]">
          Current Initiative
        </span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-sans font-bold text-xl text-[#0A0A0A]">NEURONEXUS &apos;26</h4>
          <span className="font-sans text-sm text-[#3d3d3d] block">Intercollegiate ML Hackathon</span>
        </div>
        <ArrowUpRight size={20} className="text-[#3d3d3d]" aria-hidden="true" />
      </div>

      <ul className="flex flex-wrap gap-4 mb-4 font-mono text-xs uppercase tracking-widest text-[#3d3d3d]">
        <li>AI / ML</li>
        <li>Research</li>
        <li>Marketing &amp; Outreach</li>
      </ul>
      <p className="font-sans text-sm text-[#3d3d3d] leading-relaxed">
        Contributing to marketing and outreach efforts toward the successful execution of Neuronexus &apos;26.
      </p>
    </div>
  );
}
