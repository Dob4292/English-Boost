import Section from "@/components/Section";
import ButtonLink from "@/components/ButtonLink";
import { bookingUrl } from "@/components/siteData";

export const metadata = { title: "Book" };

export default function BookPage() {
  return (
    <Section
      title="Book a Trial Session"
      subtitle="We’ll meet, set goals, and map out your learning plan."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] bg-white/70 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">What you’ll get</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>• Quick level check + speaking assessment</li>
            <li>• Clear goals + timeline</li>
            <li>• A plan that fits your schedule</li>
          </ul>
          <div className="mt-6">
            <ButtonLink href="/contact" variant="ghost">Not ready? Ask a question</ButtonLink>
          </div>
        </div>

        <div className="rounded-[28px] bg-gradient-to-br from-white/70 to-ocean-50 border border-ocean-100 shadow-soft p-6">
          <h2 className="text-xl font-semibold">Booking</h2>
          {bookingUrl ? (
            <>
              <p className="mt-3 text-slate-600">Click below to book on our scheduling page.</p>
              <div className="mt-5">
                <ButtonLink href={bookingUrl} external>
                  Open Booking Page
                </ButtonLink>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-slate-600">
                Booking link isn’t set yet. No problem — once you choose Calendly/Acuity, paste the link and this page will
                instantly work.
              </p>
              <div className="mt-5 rounded-2xl border border-ocean-100 bg-white/70 p-4 text-sm text-slate-700">
                <div className="font-medium">How to add your booking link</div>
                <ol className="mt-2 list-decimal list-inside space-y-1">
                  <li>Create a Calendly or Acuity link</li>
                  <li>Add it to Vercel as an environment variable: <span className="font-mono">NEXT_PUBLIC_BOOKING_URL</span></li>
                  <li>Redeploy (one click)</li>
                </ol>
              </div>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
