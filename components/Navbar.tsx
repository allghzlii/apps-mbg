import Link from "next/link";
import { Container } from "./Container";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Data Laporan", href: "/data" },
  { label: "Asosiasi", href: "/#asosiasi" },
  { label: "FAQ", href: "/faq" },
  { label: "Konsep", href: "/konsep" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 text-slate-100 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold tracking-tight text-white shadow">
            APPS MBG
          </div>
          <p className="hidden text-sm text-slate-300 sm:block">
            Asosiasi Pengusaha, Pekerja, dan Supplier MBG
          </p>
        </div>
        <nav className="hidden items-center gap-4 text-sm font-medium text-slate-100 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 transition hover:bg-slate-800"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/lapor"
            className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Kirim Laporan
          </Link>
        </nav>
        <Link
          href="/lapor"
          className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 lg:hidden"
        >
          Lapor
        </Link>
      </Container>
      <div className="border-t border-slate-800 bg-slate-900 lg:hidden">
        <Container className="w-full overflow-x-auto py-2">
          <div className="flex gap-3 text-sm text-slate-100">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-slate-700 bg-slate-900 px-3 py-1 shadow-sm transition hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </header>
  );
}
