'use client';

import Link from "next/link";

type Props = {
  whatsAppLink: string;
};

export function ChatbotActions({ whatsAppLink }: Props) {
  const buttonClasses =
    "flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0";

  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      <a
        href={whatsAppLink}
        className={`${buttonClasses} bg-emerald-600 hover:bg-emerald-700`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
      <Link href="/lapor" className={`${buttonClasses} bg-slate-800 hover:bg-slate-700`}>
        Form Laporan
      </Link>
    </div>
  );
}
