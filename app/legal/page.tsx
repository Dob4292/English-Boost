import Section from "@/components/Section";

export const metadata = { title: "Legal" };

export default function LegalPage() {
  return (
    <Section title="Legal" subtitle="Basic placeholders — replace with your real policies when ready.">
      <div className="grid gap-6">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">Privacy</h2>
          <p className="mt-3 text-slate-600">
            Add your privacy policy here (what you collect, what you store, how payments are handled).
          </p>
        </div>
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">Terms</h2>
          <p className="mt-3 text-slate-600">
            Add your terms here (cancellations, rescheduling, refunds, lesson expectations).
          </p>
        </div>
      </div>
    </Section>
  );
}
