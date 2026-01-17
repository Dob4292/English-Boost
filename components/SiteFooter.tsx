import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ocean-100 bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold">English Boost Academy</div>
          <p className="text-sm text-slate-600 mt-2">
            Practical English for work, travel, interviews, and everyday life — taught with structure, humor, and real
            conversation.
          </p>
        </div>

        <div className="text-sm">
          <div className="font-semibold">Quick links</div>
          <div className="mt-2 grid gap-2">
            <Link className="text-ocean-800 hover:underline" href="/pricing">Pricing</Link>
            <Link className="text-ocean-800 hover:underline" href="/book">Book a trial</Link>
            <Link className="text-ocean-800 hover:underline" href="/contact">Contact</Link>
            <Link className="text-ocean-800 hover:underline" href="/legal">Legal</Link>
          </div>
        </div>

        <div className="text-sm">
          <div className="font-semibold">Next steps</div>
          <p className="text-slate-600 mt-2">
            Once you pick a booking tool (Calendly/Acuity) and payments (Stripe/PayPal), we’ll drop the links in and you’re
            ready to sell.
          </p>
        </div>
      </div>
      <div className="border-t border-ocean-100">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 flex items-center justify-between">
          <span>© {year} English Boost Academy</span>
          <span className="hidden sm:inline">Made with ocean vibes 🌊</span>
        </div>
      </div>
    </footer>
  );
}
