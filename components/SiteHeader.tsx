import Link from "next/link";

const nav = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" }
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-ocean-100">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-700 shadow-soft" />
          <div className="leading-tight">
            <div className="font-semibold">English Boost Academy</div>
            <div className="text-xs text-slate-600">Confidence-first coaching</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-ocean-50 hover:text-slate-900 transition"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/book"
          className="inline-flex items-center justify-center rounded-2xl bg-ocean-700 px-4 py-2 text-sm text-white shadow-soft hover:bg-ocean-800 transition"
        >
          Book a Trial
        </Link>
      </div>

      <div className="md:hidden border-t border-ocean-100">
        <nav className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between text-sm">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="px-2 py-2 rounded-lg hover:bg-ocean-50 transition">
              {i.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
