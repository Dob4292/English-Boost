import ButtonLink from "@/components/ButtonLink";
import WaveDivider from "@/components/WaveDivider";

export default function HomePage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-12 md:pt-16">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ocean-200 bg-white/60 px-4 py-2 text-sm text-ocean-800">
              🌊 Ocean-fresh English • Real conversation • Real confidence
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight">
              Speak English confidently — for work, travel, and real life.
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              English Boost Academy is a practical, confidence-first coaching experience. We focus on speaking, listening,
              vocabulary, and the situations you actually face.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/book">Book a Trial Session</ButtonLink>
              <ButtonLink href="/pricing" variant="ghost">View Pricing</ButtonLink>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3 text-sm">
              {["45-minute lessons", "Personalized curriculum", "Friendly + structured"].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-ocean-100 bg-white/70 p-4 shadow-soft"
                >
                  <div className="font-medium">{t}</div>
                  <div className="text-slate-600 mt-1">Built for busy adults</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6 md:p-8">
              <div className="text-sm text-slate-600">A typical lesson includes</div>
              <ul className="mt-4 space-y-3 text-slate-800">
                <li className="flex gap-3"><span>✅</span><span>Warm-up conversation + pronunciation</span></li>
                <li className="flex gap-3"><span>✅</span><span>Targeted vocabulary for your goals</span></li>
                <li className="flex gap-3"><span>✅</span><span>Role-play: interviews, meetings, travel, small talk</span></li>
                <li className="flex gap-3"><span>✅</span><span>Homework that’s realistic (not overwhelming)</span></li>
              </ul>
              <div className="mt-6 rounded-2xl bg-gradient-to-br from-ocean-50 to-white border border-ocean-100 p-4">
                <div className="text-sm text-slate-600">Goal examples</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Job interviews",
                    "Business English",
                    "Travel + immigration",
                    "Pronunciation",
                    "Grammar confidence",
                    "Daily conversation"
                  ].map((x) => (
                    <span key={x} className="text-xs rounded-full bg-white px-3 py-1 border border-ocean-100">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -z-10 -inset-6 blur-2xl opacity-60 bg-gradient-to-br from-ocean-200 to-ocean-50" />
          </div>
        </div>
      </div>

      <WaveDivider />

      <div className="mx-auto max-w-6xl px-4 pb-12 md:pb-16">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Ready to start?</h2>
          <p className="mt-3 text-slate-600">
            Book a trial session and we’ll set goals, measure your level, and create a plan that actually fits your life.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/book">Book a Trial</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Ask a Question</ButtonLink>
          </div>
        </div>
      </div>

      <WaveDivider flip />
    </>
  );
}
