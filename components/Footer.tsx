import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <Container className="flex flex-col gap-3 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-800">APPS MBG</p>
          <p>Asosiasi Pengusaha, Pekerja, dan Supplier MBG</p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <Link href="mailto:info@appsmbg.id" className="hover:text-slate-800">
            info@appsmbg.id
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/privacy" className="hover:text-slate-800">
              Kebijakan Privasi (placeholder)
            </Link>
            <span className="text-slate-400">|</span>
            <span>&copy; {year} APPS MBG</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
