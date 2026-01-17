import Section from "@/components/Section";
import WaveDivider from "@/components/WaveDivider";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <Section
        title="About English Boost Academy"
        subtitle="A coaching experience that’s supportive, structured, and actually fun."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
            <h2 className="text-xl font-semibold">My teaching style</h2>
            <p className="mt-3 text-slate-600">
              I focus on real conversation, confidence, and clear feedback — without making you feel embarrassed.
              Lessons are built around your goals, your schedule, and the situations you actually face.
            </p>
            <ul className="mt-5 space-y-2 text-slate-700">
              <li>• Friendly corrections (so you improve fast)</li>
              <li>• Pronunciation + listening practice</li>
              <li>• Practical vocabulary you’ll reuse</li>
              <li>• Homework that fits real life</li>
            </ul>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-white/70 to-ocean-50 border border-ocean-100 shadow-soft p-6">
            <h2 className="text-xl font-semibold">Who it’s for</h2>
            <p className="mt-3 text-slate-600">
              Adults who want to speak confidently for work, travel, interviews, or everyday life — and want a teacher who
              keeps it real.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 text-sm">
              {[
                { t: "Business English", d: "Meetings, emails, presentations" },
                { t: "Conversation", d: "Small talk, confidence, flow" },
                { t: "Advanced", d: "Nuance, speed, accuracy" },
                { t: "Travel", d: "Airport, hotels, daily errands" }
              ].map((x) => (
                <div key={x.t} className="rounded-2xl bg-white/80 border border-ocean-100 p-4">
                  <div className="font-medium">{x.t}</div>
                  <div className="text-slate-600 mt-1">{x.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <WaveDivider />

      <Section title="Add your personal bio here" subtitle="When you’re ready, we’ll replace this with your story.">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <p className="text-slate-600">
            Paste your bio here (or tell me a few details and I’ll write it). You can also add a photo later.
          </p>
        </div>
      </Section>
    </>
  );
}
