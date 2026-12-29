/** Current initiative: all detail is visible, nothing is gated behind hover. */
export default function FeaturedInitiative() {
  return (
    <div className="relative flex flex-col mt-12 w-full md:w-3/4 bg-black/5 p-6 rounded-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 bg-[var(--color-accent-ink)] rounded-full" aria-hidden="true" />
        <span className="text-sm text-[var(--color-accent-ink)]">
          Current initiative
        </span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-sans font-bold text-xl text-[#0A0A0A]">NEURONEXUS &apos;26</h4>
          <span className="font-sans text-sm text-[#0A0A0A]/80 block">Intercollegiate ML Hackathon</span>
        </div>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-sm text-[#0A0A0A]/80">
        <li>AI / ML</li>
        <li>Research</li>
        <li>Marketing &amp; Outreach</li>
      </ul>
      <p className="font-sans text-sm text-[#0A0A0A]/80 leading-relaxed">
        Contributing to marketing and outreach efforts toward the successful execution of Neuronexus &apos;26.
      </p>
    </div>
  );
}
