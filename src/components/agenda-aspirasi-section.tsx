"use client";

import React, { useState } from "react";
import {
  CheckCircle,
  Clock,
  MapPin,
  PaperPlaneTilt,
} from "@phosphor-icons/react";
import { useVillageStore } from "@/lib/data-store";
import { formatDateID } from "@/lib/utils";
import { RevealBlock } from "@/components/ui/motion";

export function AgendaAspirasiSection() {
  const { agenda, aspirations, saveAspirations } = useVillageStore();
  const [aspForm, setAspForm] = useState({ name: "", contact: "", subject: "", message: "" });
  const [aspSubmitted, setAspSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aspForm.name.trim() || !aspForm.contact.trim() || !aspForm.message.trim()) return;

    saveAspirations([
      {
        id: `asp-${Date.now()}`,
        name: aspForm.name.trim(),
        contact: aspForm.contact.trim(),
        subject: aspForm.subject.trim() || "Aspirasi Warga",
        message: aspForm.message.trim(),
        createdAt: new Date().toISOString().split("T")[0],
        status: "Baru" as const,
      },
      ...aspirations,
    ]);
    setAspSubmitted(true);
    setAspForm({ name: "", contact: "", subject: "", message: "" });
    window.setTimeout(() => setAspSubmitted(false), 5000);
  };

  return (
    <section className="bg-[#f5f5f7] border-t border-slate-900/[0.08] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <RevealBlock className="lg:col-span-6 space-y-6">
          <div id="agenda" className="scroll-mt-24 space-y-2">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-sky-700">
              Jadwal Agenda
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0b0f19]">
              Kegiatan & rembug warga.
            </h2>
            <p className="text-[14px] text-slate-600 leading-relaxed max-w-[48ch]">
              Agenda musyawarah, posyandu, dan pelatihan UMKM di lingkungan Desa Kadugenep.
            </p>
          </div>

          <div className="space-y-3.5">
            {agenda.map((ag) => (
              <div
                key={ag.id}
                className="p-5 rounded-3xl bg-white ring-1 ring-slate-900/[0.07] space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-semibold text-[#0b0f19] leading-snug">
                    {ag.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#f4f5f7] text-slate-700 tabular-nums shrink-0">
                    {formatDateID(ag.date)}
                  </span>
                </div>
                <p className="text-[13px] text-slate-600 leading-relaxed">{ag.description}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-slate-600 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-sky-700 font-medium tabular-nums">
                    <Clock size={14} weight="light" />
                    {ag.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} weight="light" />
                    {ag.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08} className="lg:col-span-6">
          <div
            id="aspirasi"
            className="scroll-mt-24 p-6 sm:p-9 rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] shadow-[0_24px_50px_-32px_rgba(15,23,42,0.16)] space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-sky-700">
                Kanal Aspirasi
              </p>
              <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#0b0f19]">
                Sampaikan usulan & laporan.
              </h2>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                Kirim ide kemajuan desa atau laporan fasilitas umum langsung ke pengurus
                Desa Kadugenep.
              </p>
            </div>

            {aspSubmitted && (
              <div className="p-4 rounded-2xl bg-emerald-50 ring-1 ring-emerald-200 text-emerald-900 text-[13px] flex items-center gap-2.5">
                <CheckCircle size={19} weight="light" className="text-emerald-700 shrink-0" />
                <span>Aspirasi Anda sudah dicatat dan akan ditindaklanjuti aparat desa.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="asp-name" className="block text-[12.5px] font-medium text-[#0b0f19] mb-1.5">
                  Nama lengkap
                </label>
                <input
                  id="asp-name"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={aspForm.name}
                  onChange={(e) => setAspForm({ ...aspForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.1] text-[13.5px] text-[#0b0f19] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="asp-contact" className="block text-[12.5px] font-medium text-[#0b0f19] mb-1.5">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="asp-contact"
                    type="tel"
                    required
                    placeholder="08123456789"
                    value={aspForm.contact}
                    onChange={(e) => setAspForm({ ...aspForm, contact: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.1] text-[13.5px] text-[#0b0f19] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="asp-subject" className="block text-[12.5px] font-medium text-[#0b0f19] mb-1.5">
                    Perihal
                  </label>
                  <input
                    id="asp-subject"
                    type="text"
                    placeholder="Usulan jalan / UMKM"
                    value={aspForm.subject}
                    onChange={(e) => setAspForm({ ...aspForm, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.1] text-[13.5px] text-[#0b0f19] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="asp-message" className="block text-[12.5px] font-medium text-[#0b0f19] mb-1.5">
                  Isi pesan / aspirasi
                </label>
                <textarea
                  id="asp-message"
                  required
                  rows={4}
                  placeholder="Tuliskan aspirasi atau laporan Anda dengan jelas..."
                  value={aspForm.message}
                  onChange={(e) => setAspForm({ ...aspForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.1] text-[13.5px] text-[#0b0f19] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-700 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#0b0f19] hover:bg-slate-800 active:scale-[0.99] text-white text-[13.5px] font-medium transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <PaperPlaneTilt size={16} weight="light" />
                <span>Kirim aspirasi ke kantor desa</span>
              </button>
            </form>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
