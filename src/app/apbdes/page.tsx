"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowsOut,
  ArrowUpRight,
  DownloadSimple,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { useVillageStore } from "@/lib/data-store";
import { formatRupiah } from "@/lib/utils";
import { PageIntro, RevealBlock } from "@/components/ui/motion";

const APBDES_NOTES: Record<string, string> = {
  "apb-1": "Transfer APBN pusat untuk pembangunan fisik jalan desa, drainase, dan intervensi gizi balita.",
  "apb-2": "Alokasi perimbangan Pemkab Serang untuk operasional BPD, RT/RW, dan siltap aparatur desa.",
  "apb-3": "Penerimaan mandiri dari sewa kios pasar desa, retribusi sentra konveksi, dan dividen BUMDes.",
  "apb-4": "Peningkatan rabat beton di koridor utama sentra tas Dusun 1 & 2 untuk kelancaran logistik.",
  "apb-5": "Dukungan mesin jahit, pelatihan branding digital pengrajin, dan inkubasi desainer tas.",
  "apb-6": "Pengembangan sistem surat digital mandiri 24 jam, layanan publik, dan sarana balai desa.",
  "apb-7": "Dana siaga tanggap bencana, perbaikan tanggul darurat, dan jaring pengaman sosial warga.",
};

const BALIHO_HIGHLIGHTS = [
  { label: "Bidang Pemerintah Desa", pct: "59,57%", amount: 684751252, note: "Siltap & operasional Pemdes, aset kantor." },
  { label: "Bidang Pembangunan Desa", pct: "33,28%", amount: 382564700, note: "Gedung Posyandu, jalan desa, dan PMT." },
  { label: "Bencana & BLT Mendesak", pct: "3,13%", amount: 36000000, note: "Bantuan langsung tunai untuk warga membutuhkan." },
  { label: "Pemberdayaan & Pembinaan", pct: "4,02%", amount: 46154100, note: "Pemberdayaan perempuan, kepemudaan, & PKK." },
];

type Tab = "Semua" | "Pendapatan" | "Belanja" | "Pembiayaan";

export default function ApbdesPage() {
  const { profile, apbdes } = useVillageStore();
  const [tab, setTab] = useState<Tab>("Semua");
  const [showBaliho, setShowBaliho] = useState(false);

  useEffect(() => {
    if (!showBaliho) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowBaliho(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showBaliho]);

  const stats = useMemo(() => {
    const sum = (cat: string, field: "budget" | "realization") =>
      apbdes.filter((a) => a.category === cat).reduce((acc, i) => acc + i[field], 0);
    const pendapatan = sum("Pendapatan", "budget");
    const pendapatanReal = sum("Pendapatan", "realization");
    const belanja = sum("Belanja", "budget");
    const belanjaReal = sum("Belanja", "realization");
    const denom = pendapatan || 1;
    return {
      pendapatan,
      pendapatanReal,
      belanja,
      belanjaReal,
      surplus: pendapatan - belanja,
      pctPendapatan: Math.round((pendapatanReal / denom) * 100),
      pctBelanja: Math.round((belanjaReal / (belanja || 1)) * 100),
      barPendapatan: Math.min(55, Math.round((pendapatanReal / denom) * 55)),
      barBelanja: Math.min(40, Math.round((belanjaReal / denom) * 40)),
    };
  }, [apbdes]);

  const filtered = useMemo(
    () => (tab === "Semua" ? apbdes : apbdes.filter((i) => i.category === tab)),
    [apbdes, tab]
  );

  const balihoUrl = profile.apbdesBalihoUrl || "/images/infografis-apbdes-2026.png";
  const waHref = `https://wa.me/62${profile.whatsapp.replace(/[^0-9]/g, "").replace(/^62/, "").replace(/^0/, "")}?text=Halo%20Pengurus%20Desa%20Kadugenep,%20saya%20ingin%20menanyakan%20informasi%20APBDes%202026`;

  return (
    <div className="bg-gradient-to-b from-[#edf2f1] to-[#f5f2eb] text-[#081b2e]">
      <PageIntro
        eyebrow="Transparansi Publik"
        title="APBDes Tahun Anggaran 2026."
        description="Laporan resmi pagu dan realisasi anggaran pendapatan serta belanja Pemerintah Desa Kadugenep — terbuka untuk diawasi bersama."
        action={
          <button
            type="button"
            onClick={() => setShowBaliho(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 text-white px-5 py-2.5 text-[13px] font-medium transition-colors cursor-pointer"
          >
            <ArrowsOut size={15} weight="light" />
            <span>Lihat baliho resmi</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
        {/* Executive 3-KPI strip */}
        <RevealBlock className="grid grid-cols-1 md:grid-cols-3 rounded-[2rem] bg-gradient-to-br from-[#071c2c] via-[#0a2738] to-[#082c2a] text-white divide-y md:divide-y-0 md:divide-x divide-white/10 overflow-hidden shadow-[0_28px_60px_-32px_rgba(7,28,44,0.45)]">
          <div className="p-7 sm:p-8 space-y-2">
            <p className="text-[12px] text-white/65">Total pagu pendapatan</p>
            <p className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] tabular-nums">
              {formatRupiah(stats.pendapatan)}
            </p>
            <p className="text-[12.5px] text-emerald-300 tabular-nums">
              Realisasi {formatRupiah(stats.pendapatanReal)} ({stats.pctPendapatan}%)
            </p>
          </div>
          <div className="p-7 sm:p-8 space-y-2">
            <p className="text-[12px] text-white/65">Total alokasi belanja</p>
            <p className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] tabular-nums">
              {formatRupiah(stats.belanja)}
            </p>
            <p className="text-[12.5px] text-sky-300 tabular-nums">
              Terserap {formatRupiah(stats.belanjaReal)} ({stats.pctBelanja}%)
            </p>
          </div>
          <div className="p-7 sm:p-8 space-y-2">
            <p className="text-[12px] text-white/65">Neraca surplus / SiLPA</p>
            <p className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-amber-200 tabular-nums">
              {stats.surplus >= 0 ? "+" : ""}
              {formatRupiah(stats.surplus)}
            </p>
            <p className="text-[12.5px] text-white/65">
              Dana cadangan & penyertaan BUMDes
            </p>
          </div>
        </RevealBlock>

        {/* Baliho preview */}
        <RevealBlock className="rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <button
            type="button"
            onClick={() => setShowBaliho(true)}
            className="lg:col-span-4 group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#f4f5f7] ring-1 ring-slate-900/[0.08] cursor-pointer text-left"
          >
            <Image
              src={balihoUrl}
              alt="Baliho Infografis APBDes Kadugenep Tahun 2026"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 left-3 right-3 rounded-full bg-[#0b0f19]/85 text-white text-[12px] font-medium py-1.5 px-3 text-center">
              Klik untuk perbesar dokumen
            </span>
          </button>

          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-1.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-sky-700">
                Baliho Publik 2026 · Disetujui BPD
              </p>
              <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#0b0f19]">
                Rincian alokasi belanja per bidang.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BALIHO_HIGHLIGHTS.map((b) => (
                <div key={b.label} className="p-4 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.06] space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-slate-700">{b.label}</span>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">{b.pct}</span>
                  </div>
                  <p className="text-[17px] font-semibold font-mono text-[#0b0f19] tabular-nums">
                    {formatRupiah(b.amount)}
                  </p>
                  <p className="text-[12px] text-slate-600">{b.note}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={balihoUrl}
                download="APBDes-Desa-Kadugenep-2026.png"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] hover:bg-slate-200/80 ring-1 ring-slate-900/[0.08] px-4 py-2 text-[12.5px] font-medium text-[#0b0f19] transition-colors"
              >
                <DownloadSimple size={15} weight="light" />
                <span>Unduh gambar HD</span>
              </a>
            </div>
          </div>
        </RevealBlock>

        {/* Flow bar */}
        <div className="rounded-3xl bg-white ring-1 ring-slate-900/[0.07] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <span className="font-semibold text-[#0b0f19]">Keseimbangan aliran kas 2026</span>
            <span className="text-slate-600 font-mono text-[12px] tabular-nums">
              {formatRupiah(stats.pendapatan)}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 flex overflow-hidden gap-1">
            <div className="h-full rounded-full bg-emerald-600" style={{ width: `${stats.barPendapatan}%` }} />
            <div className="h-full rounded-full bg-sky-700" style={{ width: `${stats.barBelanja}%` }} />
            <div className="h-full rounded-full bg-amber-500 flex-1" />
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[12px] text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Pendapatan ({stats.pctPendapatan}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-700" />
              Belanja ({stats.pctBelanja}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Cadangan SiLPA
            </span>
          </div>
        </div>

        {/* Filter & budget items */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(["Semua", "Pendapatan", "Belanja", "Pembiayaan"] as const).map((t) => {
                const count = t === "Semua" ? apbdes.length : apbdes.filter((i) => i.category === t).length;
                if (t !== "Semua" && count === 0) return null;
                const active = tab === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0b0f19] text-white"
                        : "bg-white text-slate-600 ring-1 ring-slate-900/[0.08] hover:text-[#0b0f19]"
                    }`}
                  >
                    {t} ({count})
                  </button>
                );
              })}
            </div>
            <p className="text-[12.5px] text-slate-600 tabular-nums">
              {filtered.length} pos anggaran
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => {
              const isIncome = item.category === "Pendapatan";
              return (
                <div
                  key={item.id}
                  className="p-6 rounded-3xl bg-white ring-1 ring-slate-900/[0.07] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11.5px]">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium ${
                          isIncome
                            ? "bg-emerald-700/[0.08] text-emerald-800"
                            : "bg-sky-700/[0.08] text-sky-800"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="font-mono font-semibold text-[#0b0f19] tabular-nums">
                        {item.percentage}%
                      </span>
                    </div>
                    <h3 className="text-[15.5px] font-semibold text-[#0b0f19] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[12.5px] text-slate-600 leading-relaxed">
                      {APBDES_NOTES[item.id] ||
                        (isIncome
                          ? "Penerimaan kas resmi desa yang dicatat secara transparan."
                          : "Alokasi belanja program kemasyarakatan dan fasilitas publik Desa Kadugenep.")}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-900/[0.06] space-y-2">
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <span className="text-[15px] font-semibold font-mono text-[#0b0f19]">
                        {formatRupiah(item.realization)}
                      </span>
                      <span className="text-[12px] font-mono text-slate-500">
                        dari {formatRupiah(item.budget)}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isIncome ? "bg-emerald-600" : "bg-sky-700"}`}
                        style={{ width: `${Math.min(100, item.percentage)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Feedback CTA */}
        <div className="rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-slate-500">
              UU No. 14/2008 & UU Desa No. 6/2014
            </p>
            <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#0b0f19]">
              Punya pertanyaan atau masukan soal anggaran?
            </h3>
            <p className="text-[13.5px] text-slate-600">
              Warga berhak mengetahui dan mengawasi setiap realisasi anggaran pembangunan
              Desa Kadugenep.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/layanan#aspirasi"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
            >
              <span>Kirim aspirasi</span>
              <ArrowUpRight size={14} weight="light" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] hover:bg-slate-200/80 ring-1 ring-slate-900/[0.08] text-[#0b0f19] px-5 py-2.5 text-[13px] font-medium transition-colors"
            >
              <WhatsappLogo size={16} weight="light" />
              <span>Tanya via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Baliho Lightbox */}
      {showBaliho && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Baliho Resmi APBDes 2026"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowBaliho(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] bg-[#0b0f19] ring-1 ring-white/15 rounded-3xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 text-white">
              <p className="text-[14px] font-medium">Baliho Resmi APBDes 2026</p>
              <div className="flex items-center gap-2">
                <a
                  href={balihoUrl}
                  download="APBDes-Desa-Kadugenep-2026.png"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[12px] font-medium"
                >
                  <DownloadSimple size={14} weight="light" />
                  <span>Unduh</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowBaliho(false)}
                  aria-label="Tutup dokumen"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <X size={16} weight="light" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto p-4 flex justify-center max-h-[80vh]">
              <div className="relative w-full max-w-2xl aspect-[1052/1360] rounded-xl overflow-hidden bg-black">
                <Image
                  src={balihoUrl}
                  alt="Dokumen Lengkap APBDes Kadugenep Tahun 2026"
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
