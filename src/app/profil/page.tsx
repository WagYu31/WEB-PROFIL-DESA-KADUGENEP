"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  GearSix,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useVillageStore, type VillageOfficial } from "@/lib/data-store";
import {
  PageIntro,
  RevealBlock,
  RevealLine,
  ScrollImageFrame,
} from "@/components/ui/motion";

function getOfficialDuty(role: string) {
  const r = role.toLowerCase();
  if (r.includes("keuangan") || r.includes("bendahara")) {
    return "Penatausahaan APBDes, pengelolaan buku kas umum, pembukuan, dan SPJ keuangan desa.";
  }
  if (r.includes("perencanaan")) {
    return "Penyusunan RKPDes, desain RAB pembangunan, pendataan wilayah, dan monitoring program.";
  }
  if (r.includes("umum") || r.includes("tu") || r.includes("tata usaha")) {
    return "Pengelolaan ketatausahaan, tata naskah dinas, inventaris aset, dan rumah tangga kantor.";
  }
  if (r.includes("pemerintahan") || r.includes("praja")) {
    return "Manajemen tata praja, administrasi kependudukan, pertanahan, dan ketenteraman wilayah.";
  }
  if (r.includes("kesejahteraan") || r.includes("kesra")) {
    return "Pembangunan sarpras desa, pemberdayaan masyarakat, dan program kesejahteraan sosial.";
  }
  if (r.includes("pelayanan") || r.includes("pelasayan")) {
    return "Pelayanan administrasi warga, surat pengantar/SKTM, pencatatan sipil, dan aduan publik.";
  }
  return "Pelaksana teknis tugas pemerintahan dan kewilayahan Desa Kadugenep.";
}

function OfficialAvatar({
  off,
  sizeClass = "w-14 h-14",
}: {
  off: VillageOfficial;
  sizeClass?: string;
}) {
  if (off.photo) {
    return (
      <div
        className={`relative ${sizeClass} rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/[0.08] shrink-0`}
      >
        <Image
          src={off.photo}
          alt={off.name}
          fill
          sizes="80px"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-2xl bg-[#0b0f19] text-white flex items-center justify-center font-semibold text-lg shrink-0`}
    >
      {off.name.charAt(0)}
    </div>
  );
}

export default function ProfilPage() {
  const { officials, sotkSettings, isAdminLoggedIn } = useVillageStore();
  const currentView = sotkSettings?.view || "bagan";
  const currentBg = sotkSettings?.bgTheme || "kantor";
  const currentBgImage = sotkSettings?.bgImage || "/images/kantor-desa-kadugenep.jpg";

  const kades = officials.find(
    (o) => o.role.toLowerCase().includes("kepala desa") || o.id === "off-1"
  );
  const bpd = officials.find(
    (o) =>
      o.role.toLowerCase().includes("bpd") ||
      o.role.toLowerCase().includes("permusyawaratan")
  );
  const sekdes = officials.find(
    (o) =>
      o.role.toLowerCase().includes("sekretaris") &&
      !o.role.toLowerCase().includes("bpd") &&
      o !== kades
  );
  const staff = officials.filter((o) => o !== kades && o !== bpd && o !== sekdes);
  const kaurList = staff.filter(
    (o) => o.role.toLowerCase().includes("kaur") || o.role.toLowerCase().includes("urusan")
  );
  const kasiList = staff.filter(
    (o) =>
      o.role.toLowerCase().includes("kasi") ||
      o.role.toLowerCase().includes("seksi") ||
      o.role.toLowerCase().includes("pelayanan") ||
      o.role.toLowerCase().includes("pelasayan")
  );
  const otherStaff = staff.filter((o) => !kaurList.includes(o) && !kasiList.includes(o));

  const renderTier = (list: VillageOfficial[], label: string, accent: "sky" | "emerald" | "slate") => {
    if (list.length === 0) return null;
    const isDark = currentBg === "kantor" || currentBg === "blueprint";
    const lineColor = isDark ? "bg-white/25" : "bg-slate-300";
    const tagClass =
      accent === "emerald"
        ? "bg-emerald-700/[0.08] text-emerald-800"
        : accent === "sky"
        ? "bg-sky-700/[0.08] text-sky-800"
        : "bg-slate-900/[0.06] text-slate-700";

    return (
      <div>
        <div className="flex flex-col items-center py-2">
          <div className={`w-px h-6 ${lineColor}`} />
          <span
            className={`px-3.5 py-1 rounded-full text-[11px] font-medium tracking-[0.04em] ${
              isDark
                ? "bg-white/[0.1] text-white/90 ring-1 ring-white/15"
                : "bg-white text-slate-700 ring-1 ring-slate-900/[0.08]"
            }`}
          >
            {label}
          </span>
          <div className={`w-px h-6 ${lineColor}`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {list.map((off, idx) => (
            <div key={off.id} className="flex flex-col">
              <div className="hidden md:block relative h-6 w-full">
                {list.length > 1 && (
                  <>
                    {idx === 0 && (
                      <div className={`absolute top-0 left-1/2 right-[-10px] h-px ${lineColor}`} />
                    )}
                    {idx > 0 && idx < list.length - 1 && (
                      <div className={`absolute top-0 left-[-10px] right-[-10px] h-px ${lineColor}`} />
                    )}
                    {idx === list.length - 1 && (
                      <div className={`absolute top-0 left-[-10px] right-1/2 h-px ${lineColor}`} />
                    )}
                  </>
                )}
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-px h-full ${lineColor}`} />
              </div>

              <div className="p-5 rounded-2xl bg-white text-[#0b0f19] ring-1 ring-slate-900/[0.08] shadow-[0_12px_30px_-18px_rgba(15,23,42,0.18)] flex flex-col justify-between gap-4 flex-1">
                <div className="space-y-3.5">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium ${tagClass}`}>
                    {off.role}
                  </span>
                  <div className="flex items-start gap-3">
                    <OfficialAvatar off={off} sizeClass="w-12 h-12" />
                    <div className="min-w-0">
                      <h4 className="text-[14.5px] font-semibold text-[#0b0f19] leading-snug">
                        {off.name}
                      </h4>
                      {(off.nrpd || off.nip) && (
                        <p className="text-[11px] font-mono text-slate-500 tabular-nums mt-0.5">
                          NRPD {off.nrpd || off.nip}
                        </p>
                      )}
                      {off.phone && (
                        <p className="text-[11.5px] font-mono text-slate-600 tabular-nums mt-0.5">
                          {off.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <p className="pt-3 border-t border-slate-900/[0.06] text-[12px] text-slate-600 leading-relaxed">
                  {getOfficialDuty(off.role)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const isDarkChart = currentBg === "kantor" || currentBg === "blueprint";

  return (
    <div className="bg-[#f2f4f0] text-[#081b2e]">
      <PageIntro
        eyebrow="Profil Pemerintahan"
        title="Kepemimpinan, balai pelayanan, dan aparatur desa."
        description="Pemerintah Desa Kadugenep, Kecamatan Petir, Kabupaten Serang berkomitmen menghadirkan pelayanan publik yang tertib, terbuka, dan dekat dengan warga."
      />

      {/* Sambutan Kepala Desa */}
      <section className="bg-gradient-to-b from-[#faf8f3] to-[#f4f1ea] border-b border-slate-900/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] bg-[#f4f5f7] p-2 ring-1 ring-slate-900/[0.07] max-w-sm mx-auto lg:mx-0">
              <ScrollImageFrame
                src="/images/kepala-desa-aopidi.jpg"
                alt="H. M. Aopidi - Kepala Desa Kadugenep"
                sizes="(max-width: 1024px) 360px, 420px"
                className="aspect-[3/4] rounded-[1.5rem] ring-1 ring-slate-900/[0.06]"
                imgClassName="object-top"
              />
              <div className="px-3 pt-3.5 pb-1.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[14px] font-semibold text-[#0b0f19]">H. M. Aopidi</p>
                  <p className="text-[12px] text-slate-600">Kepala Desa Kadugenep</p>
                </div>
                <span className="text-[11px] font-medium tabular-nums text-slate-600 bg-white px-2.5 py-1 rounded-full ring-1 ring-slate-900/[0.06]">
                  2019–2025
                </span>
              </div>
            </div>
          </div>

          <RevealBlock className="lg:col-span-7 space-y-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-sky-700">
              Sambutan Kepala Desa
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0b0f19]">
              <RevealLine>Membangun desa,</RevealLine>
              <RevealLine delay={0.08} className="text-emerald-800">
                melayani warga dengan terbuka.
              </RevealLine>
            </h2>

            <div className="space-y-4 text-[14.5px] sm:text-[15.5px] leading-[1.75] text-slate-600 max-w-[60ch]">
              <p className="italic text-[#0b0f19]">
                &ldquo;Assalamu&apos;alaikum Warahmatullahi Wabarakatuh.&rdquo;
              </p>
              <p>
                Selamat datang di portal resmi Pemerintah Desa Kadugenep. Kami menyambut
                seluruh warga dan masyarakat luas dengan penuh rasa hormat dan keterbukaan.
              </p>
              <p>
                Sebagai sentra industri kreatif yang dijuluki{" "}
                <strong className="font-semibold text-[#0b0f19]">
                  Desa Kecil Seribu Mesin
                </strong>
                , visi utama kami adalah memajukan perekonomian warga pengrajin tas,
                menjaga kelestarian sektor pertanian, serta menjamin seluruh pelayanan
                administrasi desa dapat diakses secara cepat, tertib, dan transparan.
              </p>
              <p>
                Mari bersama-sama kita bangun Desa Kadugenep yang religius, mandiri, dan
                berdaya saing nasional.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-900/[0.08] flex flex-wrap gap-6 text-[13px] font-medium text-[#0b0f19]">
              <span>Transparansi APBDes</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>Pelayanan Surat Digital</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>Dukungan UMKM Tas</span>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Balai Desa */}
      <section id="balai-desa" className="scroll-mt-24 bg-[#eef3f1] border-b border-slate-900/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <RevealBlock className="lg:col-span-5 space-y-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-slate-500">
              Kantor Balai Desa
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0b0f19]">
              Pusat layanan tatap muka & konsultasi.
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-slate-600">
              Balai Desa Kadugenep menyediakan loket pelayanan administrasi kependudukan,
              pengesahan berkas resmi, pengurusan SKU usaha tas, dan ruang musyawarah
              masyarakat.
            </p>

            <div className="space-y-3 pt-2 text-[13.5px]">
              <div className="flex items-start gap-3">
                <Clock size={18} weight="light" className="text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0b0f19]">Jam operasional</p>
                  <p className="text-slate-600 tabular-nums">
                    Senin–Kamis 08:00–16:00 · Jumat 08:00–11:30 & 13:30–16:00 WIB
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} weight="light" className="text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0b0f19]">Alamat kantor</p>
                  <p className="text-slate-600">
                    Jl. Raya Petir – Serang Km. 3, Kadugenep, Kec. Petir, Kab. Serang 42172
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <span>Ajukan surat mandiri</span>
                <ArrowUpRight size={14} weight="light" />
              </Link>
              <a
                href="https://wa.me/6283857178552?text=Halo%20Pemerintah%20Desa%20Kadugenep,%20saya%20ingin%20menanyakan%20informasi%20pelayanan%20kantor%20desa."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-100 ring-1 ring-slate-900/[0.1] text-[#0b0f19] px-5 py-2.5 text-[13px] font-medium transition-colors"
              >
                <WhatsappLogo size={16} weight="light" />
                <span>Hubungi petugas</span>
              </a>
            </div>
          </RevealBlock>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white p-2 ring-1 ring-slate-900/[0.07] shadow-[0_24px_50px_-28px_rgba(15,23,42,0.14)]">
              <ScrollImageFrame
                src="/images/kantor-desa-kadugenep.jpg"
                alt="Kantor dan Balai Desa Kadugenep Petir Serang"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[16/10] rounded-[1.5rem]"
                imgClassName="brightness-[1.09] contrast-[1.04] saturate-[1.08]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bagan SOTK */}
      <section id="sotk" className="scroll-mt-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-sky-700">
                Struktur Organisasi (SOTK)
              </p>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0b0f19]">
                <RevealLine>Susunan aparatur</RevealLine>
                <RevealLine delay={0.08}>Pemerintah Desa Kadugenep.</RevealLine>
              </h2>
              <p className="text-[14.5px] text-slate-600 leading-relaxed">
                Sesuai Permendagri No. 84 Tahun 2015, menampilkan garis komando eksekutif
                dan kemitraan koordinatif bersama BPD.
              </p>
            </div>

            {isAdminLoggedIn && (
              <Link
                href="/admin"
                className="self-start lg:self-end inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] hover:bg-slate-200/70 ring-1 ring-slate-900/[0.08] px-4 py-2 text-[12.5px] font-medium text-[#0b0f19] transition-colors"
              >
                <GearSix size={15} weight="light" />
                <span>Atur bagan di dashboard</span>
              </Link>
            )}
          </div>

          {currentView === "bagan" ? (
            <div
              className={`relative rounded-[2rem] p-5 sm:p-8 md:p-12 overflow-hidden ring-1 ${
                currentBg === "kantor"
                  ? "ring-slate-900/20"
                  : currentBg === "blueprint"
                  ? "bg-[#0b1524] ring-white/10"
                  : "bg-[#f5f5f7] ring-slate-900/[0.07]"
              }`}
            >
              {currentBg === "kantor" && (
                <div className="absolute inset-0 z-0">
                  <Image
                    src={currentBgImage}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover object-center scale-105"
                  />
                  <div className="absolute inset-0 bg-[#070f1c]/88" />
                </div>
              )}

              {currentBg === "blueprint" && (
                <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
              )}

              {/* Legend */}
              <div
                className={`relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 border-b text-[11.5px] ${
                  isDarkChart ? "border-white/15 text-white/75" : "border-slate-900/[0.08] text-slate-600"
                }`}
              >
                <span>Permendagri No. 84 Tahun 2015</span>
                <div className="flex items-center gap-5">
                  <span className="flex items-center gap-2">
                    <span className={`w-5 h-px ${isDarkChart ? "bg-white/60" : "bg-slate-500"}`} />
                    Garis komando
                  </span>
                  <span className="flex items-center gap-2">
                    <span className={`w-5 border-t border-dashed ${isDarkChart ? "border-amber-300/80" : "border-amber-600"}`} />
                    Garis koordinasi (BPD)
                  </span>
                </div>
              </div>

              <div className="relative z-10 pt-8 max-w-5xl mx-auto">
                {/* Level 1: Kades & BPD */}
                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="hidden lg:block lg:col-span-3" />

                  {kades && (
                    <div className="lg:col-span-6 flex justify-center relative z-10">
                      <div className="w-full max-w-md p-6 rounded-3xl bg-white text-[#0b0f19] ring-1 ring-slate-900/[0.08] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-[#0b0f19] text-white">
                            Pimpinan eksekutif
                          </span>
                          {kades.period && (
                            <span className="text-[11.5px] font-medium tabular-nums text-slate-500">
                              {kades.period}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <OfficialAvatar off={kades} sizeClass="w-20 h-20" />
                          <div className="min-w-0 space-y-1">
                            <p className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-sky-700">
                              {kades.role}
                            </p>
                            <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#0b0f19] leading-snug">
                              {kades.name}
                            </h3>
                            {kades.phone && (
                              <a
                                href={`https://wa.me/62${kades.phone.replace(/\D/g, "").replace(/^62/, "").replace(/^0/, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[12px] font-mono text-slate-600 hover:text-sky-700 tabular-nums pt-0.5"
                              >
                                <WhatsappLogo size={14} weight="light" />
                                <span>{kades.phone}</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {bpd && (
                    <div className="lg:col-span-3 relative z-10">
                      <div className="p-5 rounded-2xl bg-white text-[#0b0f19] ring-1 ring-slate-900/[0.08] shadow-lg space-y-3">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-amber-500/12 text-amber-900">
                          Mitra BPD
                        </span>
                        <div className="flex items-center gap-3">
                          <OfficialAvatar off={bpd} sizeClass="w-12 h-12" />
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-slate-500">{bpd.role}</p>
                            <h4 className="text-[14px] font-semibold text-[#0b0f19] leading-snug">
                              {bpd.name}
                            </h4>
                            {bpd.phone && (
                              <p className="text-[11px] font-mono text-slate-500 tabular-nums mt-0.5">
                                {bpd.phone}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {kades && bpd && (
                    <div className="hidden lg:block absolute right-[24%] top-1/2 -translate-y-1/2 w-8 border-t border-dashed border-amber-300/80 z-0" />
                  )}
                </div>

                {/* Level 2: Sekdes */}
                {sekdes && (
                  <>
                    <div className="flex flex-col items-center py-2">
                      <div className={`w-px h-8 ${isDarkChart ? "bg-white/25" : "bg-slate-300"}`} />
                    </div>
                    <div className="flex justify-center">
                      <div className="w-full max-w-md p-5 rounded-2xl bg-white text-[#0b0f19] ring-1 ring-slate-900/[0.08] shadow-lg flex items-center gap-4">
                        <OfficialAvatar off={sekdes} sizeClass="w-16 h-16" />
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-sky-700">
                            {sekdes.role}
                          </p>
                          <h4 className="text-[16.5px] font-semibold text-[#0b0f19]">
                            {sekdes.name}
                          </h4>
                          {(sekdes.nrpd || sekdes.nip) && (
                            <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                              NRPD {sekdes.nrpd || sekdes.nip}
                            </p>
                          )}
                          <p className="text-[12px] text-slate-600 leading-snug pt-0.5">
                            Koordinator administrasi umum, keuangan, dan berkas desa.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {renderTier(
                  kaurList.length > 0 ? kaurList : staff.slice(0, 3),
                  "Unsur Sekretariat · Kepala Urusan (Kaur)",
                  "sky"
                )}
                {renderTier(
                  kasiList.length > 0 ? kasiList : staff.slice(3),
                  "Pelaksana Teknis · Kepala Seksi (Kasi)",
                  "emerald"
                )}
                {renderTier(otherStaff, "Unsur Kewilayahan & Staf Lainnya", "slate")}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {officials.map((off) => (
                <RevealBlock key={off.id}>
                  <div className="p-5 rounded-2xl bg-[#f7f8fa] ring-1 ring-slate-900/[0.07] flex items-center gap-4 h-full">
                    <OfficialAvatar off={off} sizeClass="w-16 h-16" />
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[11.5px] font-medium text-sky-700">{off.role}</p>
                      <h4 className="text-[15.5px] font-semibold text-[#0b0f19] truncate">
                        {off.name}
                      </h4>
                      {off.period && (
                        <p className="text-[11.5px] text-slate-500 tabular-nums">{off.period}</p>
                      )}
                      {off.phone && (
                        <p className="text-[11.5px] font-mono text-slate-600 tabular-nums">
                          {off.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
