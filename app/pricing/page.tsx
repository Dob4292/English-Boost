import Section from "@/components/Section";
import ButtonLink from "@/components/ButtonLink";
import { pricing } from "@/components/siteData";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <Section title="Pricing" subtitle="Transparent, simple pricing. 45-minute lessons.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <div className="text-sm text-slate-600">{pricing.single.description}</div>
          <h2 className="mt-2 text-2xl font-semibold">{pricing.single.title}</h2>
          <div className="mt-4 text-3xl font-semibold text-ocean-800">{pricing.single.price}</div>
          <ul className="mt-5 space-y-2 text-slate-700">
            <li>• Personalized lesson plan</li>
            <li>• Speaking + listening focus</li>
            <li>• Optional homework</li>
          </ul>
          <div className="mt-6 flex gap-3 flex-wrap">
            <ButtonLink href="/book">Book a Trial</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Ask a question</ButtonLink>
          </div>
          <p className="mt-4 text-xs text-slate-500">* Replace “(add price)” with your real prices.</p>
        </div>

        <div className="rounded-[28px] bg-gradient-to-br from-white/70 to-ocean-50 border border-ocean-100 shadow-soft p-6">
          <div className="text-sm text-slate-600">Bundles (save & stay consistent)</div>
          <div className="mt-4 grid gap-3">
            {pricing.bundles.map((b) => (
              <div key={b.title} className="rounded-2xl bg-white/80 border border-ocean-100 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">{b.title}</div>
                    <div className="text-sm text-slate-600 mt-1">{b.description}</div>
                  </div>
                  <div className="font-semibold text-ocean-800">{b.price}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-600">
            When you pick Stripe or PayPal, we’ll turn these into instant checkout buttons.
          </p>
        </div>
      </div>
    </Section>
  );
}
