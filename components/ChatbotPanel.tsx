'use client';

import { useState } from "react";

const tabs = ["Deskripsi", "Alur", "Update", "Privasi Data"] as const;

export function ChatbotPanel() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Deskripsi");

  const tabContent: Record<(typeof tabs)[number], JSX.Element> = {
    Deskripsi: (
      <p className="text-sm text-slate-200">
        Chatbot APPS MBG memudahkan orang tua, siswa, guru, dan pekerja dapur menyampaikan laporan terkait
        pelaksanaan Program Makan Bergizi Gratis. Laporan yang masuk diklasifikasikan berdasarkan lokasi,
        kategori masalah, dan tingkat keparahan, lalu dirapikan dalam basis data nasional.
      </p>
    ),
    Alur: (
      <ol className="list-decimal space-y-2 pl-4 text-sm text-slate-200">
        <li>Pelapor mengirimkan laporan melalui WhatsApp atau formulir daring.</li>
        <li>Sistem mencatat serta mengkategorikan laporan berdasarkan lokasi dan jenis masalah.</li>
        <li>Tim APPS MBG melakukan verifikasi dan, bila perlu, menghubungi pelapor.</li>
        <li>
          Laporan diteruskan ke pihak terkait (sekolah, pemerintah daerah, kementerian/lembaga) dan dipantau
          tindak lanjutnya.
        </li>
      </ol>
    ),
    Update: (
      <p className="text-sm text-slate-200">
        Fitur chatbot akan dikembangkan secara bertahap, termasuk integrasi dengan sistem pelacakan laporan dan
        notifikasi status tindak lanjut. Informasi pembaruan akan diumumkan di laman ini.
      </p>
    ),
    "Privasi Data": (
      <p className="text-sm text-slate-200">
        Identitas pelapor tidak dipublikasikan. Data individu hanya digunakan untuk verifikasi dan penanganan
        kasus. Data agregat tanpa nama dapat digunakan untuk laporan kebijakan, edukasi publik, dan penguatan
        pengawasan program MBG.
      </p>
    ),
  };

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3 text-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={`rounded-full px-4 py-2 font-semibold transition ${
              active === tab ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-4">{tabContent[active]}</div>
    </div>
  );
}
