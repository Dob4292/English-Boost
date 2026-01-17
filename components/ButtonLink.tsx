import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
};

export default function ButtonLink({ href, children, variant = "primary", external }: Props) {
  const cls =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-2xl bg-ocean-700 px-5 py-3 text-white shadow-soft hover:bg-ocean-800 transition"
      : "inline-flex items-center justify-center rounded-2xl border border-ocean-200 bg-white/60 px-5 py-3 text-ocean-800 hover:bg-white transition";

  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}
