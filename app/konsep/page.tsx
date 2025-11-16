import Link from "next/link";
import { Container } from "@/components/Container";
import { konsepPlatform } from "@/content/konsep-platform";

export default function KonsepPage() {
  return (
    <div className="bg-white py-12">
      <Container className="max-w-5xl space-y-10">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Dokumen Konsep</p>
          <h1 className="text-3xl font-bold text-slate-900">
            Konsep Implementasi Asosiasi MBG & Platform Pengaduan Nasional
          </h1>
          <p className="text-slate-700">
            Berikut konten lengkap sebagai bahan presentasi publik. Daftar isi di bawah memudahkan navigasi tiap
            bagian.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Daftar Isi</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {konsepPlatform.map((section) => (
              <Link
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm text-slate-800 shadow-sm transition hover:bg-emerald-50"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {section.title}
              </Link>
            ))}
          </div>
        </section>

        <div className="space-y-8">
          {konsepPlatform.map((section) => (
            <Section key={section.id} id={section.id} title={section.title}>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-slate-700">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-slate-700">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.subsections && (
                <div className="mt-4 space-y-4">
                  {section.subsections.map((sub) => (
                    <div key={sub.title} className="space-y-2 rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <h3 className="text-base font-semibold text-slate-900">{sub.title}</h3>
                      {sub.paragraphs?.map((p) => (
                        <p key={p} className="text-slate-700">
                          {p}
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="list-disc space-y-2 pl-5 text-slate-700">
                          {sub.bullets.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Section>
          ))}
        </div>
      </Container>
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}
