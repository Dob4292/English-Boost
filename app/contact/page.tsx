import Section from "@/components/Section";
import { emailAddress, whatsappUrl } from "@/components/siteData";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Section title="Contact" subtitle="Questions? Tell us your goal and we’ll help you pick the best plan.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">Message</h2>
          <p className="mt-3 text-slate-600">
            This site is set up for simple contact links (email/WhatsApp). If you want a real contact form later, we can
            add one (Formspree, Google Forms, or a custom form).
          </p>

          <div className="mt-6 grid gap-3">
            <a
              className="rounded-2xl border border-ocean-200 bg-white/70 p-4 hover:bg-white transition"
              href={emailAddress ? `mailto:${emailAddress}` : "#"}
            >
              <div className="text-sm text-slate-600">Email</div>
              <div className="font-medium text-ocean-800">
                {emailAddress || "Add NEXT_PUBLIC_CONTACT_EMAIL"}
              </div>
            </a>

            <a
              className="rounded-2xl border border-ocean-200 bg-white/70 p-4 hover:bg-white transition"
              href={whatsappUrl || "#"}
              target={whatsappUrl ? "_blank" : undefined}
              rel={whatsappUrl ? "noreferrer" : undefined}
            >
              <div className="text-sm text-slate-600">WhatsApp</div>
              <div className="font-medium text-ocean-800">
                {whatsappUrl ? "Open WhatsApp" : "Add NEXT_PUBLIC_WHATSAPP_URL"}
              </div>
            </a>
          </div>
        </div>

        <div className="rounded-[28px] bg-gradient-to-br from-white/70 to-ocean-50 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">What to include</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>• Your current level (beginner / intermediate / advanced)</li>
            <li>• Your goal (job, travel, conversation, exams)</li>
            <li>• Your time zone + availability</li>
          </ul>
          <div className="mt-6 rounded-2xl bg-white/80 border border-ocean-100 p-4 text-sm text-slate-600">
            Once you tell me your actual email + WhatsApp link, I’ll drop them in for you.
          </div>
        </div>
      </div>
    </Section>
  );
}
