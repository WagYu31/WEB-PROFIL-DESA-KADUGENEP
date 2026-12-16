"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye } from "@phosphor-icons/react";
import { CivicNoticeBar } from "@/components/civic-notice-bar";
import { LivingRiceHero } from "@/components/living-rice-hero";
import { Counter } from "@/components/ui/counter";
import { ArticleImage } from "@/components/ui/article-image";
import {
  RevealBlock,
  RevealLine,
  ScrollImageFrame,
  ScrollText,
} from "@/components/ui/motion";
import { useVillageStore } from "@/lib/data-store";
import { formatDateID, formatRupiah } from "@/lib/utils";

export default function HomePage() {
  const { profile, articles, apbdes, agenda } = useVillageStore();

  const latestArticles = useMemo(() => articles.slice(0, 4), [articles]);
  const featuredArticle = latestArticles[0];
  const sideArticles = latestArticles.slice(1);
  const upcomingAgenda = useMemo(() => agenda.slice(0, 2), [agenda]);

  const apbdesSummary = useMemo(() => {
    const sum = (cat: string, field: "budget" | "realization") =>
      apbdes.filter((a) => a.category === cat).reduce((acc, i) => acc + i[field], 0);
    const pendapatan = sum("Pendapatan", "budget");
    const belanja = sum("Belanja", "budget");
    const belanjaReal = sum("Belanja", "realization");
    const serapan = belanja ? Math.round((belanjaReal / belanja) * 100) : 0;
    return { pendapatan, belanja, serapan };
  }, [apbdes]);

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white text-[#0b0f19]">
      {/* 1. Full-bleed living rice-field videotron hero */}
      <LivingRiceHero />

      {/* 2. Official notice ribbon */}
      <CivicNoticeBar />

      {/* 3. Key figures strip & compact profile intro */}
      <section className="bg-white border-b border-slate-900/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Hairline-divided typographic metrics */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-900/[0.08] border-b border-slate-900/[0.08]">
            <div className="py-8 sm:py-10 lg:pr-8">
              <dt className="text-[12px] text-slate-600">Jumlah penduduk</dt>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#0b0f19] tabular-nums mt-1">
                <Counter end={profile.stats.population} duration={1.8} />
              </dd>
              <p className="text-[12px] text-slate-500 tabular-nums mt-0.5">
                {profile.stats.families.toLocaleString("id-ID")} kepala keluarga
              </p>
            </div>
            <div className="py-8 sm:py-10 pl-6 lg:px-8 border-l lg:border-l-0 border-slate-900/[0.08]">
              <dt className="text-[12px] text-slate-600">Sentra konveksi</dt>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#0b0f19] tabular-nums mt-1">
                <Counter end={profile.stats.bagCraftsmen} duration={1.6} suffix="+" />
              </dd>
              <p className="text-[12px] text-slate-500 mt-0.5">Unit bengkel mesin tas</p>
            </div>
            <div className="py-8 sm:py-10 lg:px-8">
              <dt className="text-[12px] text-slate-600">Lahan pertanian</dt>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#0b0f19] tabular-nums mt-1">
                <Counter end={120} duration={1.5} suffix=" Ha" />
              </dd>
              <p className="text-[12px] text-slate-500 mt-0.5">Sawah irigasi produktif</p>
            </div>
            <div className="py-8 sm:py-10 pl-6 lg:pl-8 border-l lg:border-l-0 border-slate-900/[0.08]">
              <dt className="text-[12px] text-slate-600">Transparansi</dt>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-sky-700 tabular-nums mt-1">
                <Counter end={100} duration={1.6} suffix="%" />
              </dd>
              <p className="text-[12px] text-slate-500 mt-0.5">APBDes terbuka untuk publik</p>
            </div>
          </dl>

          {/* Editorial profile split */}
          <div className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <ScrollText className="space-y-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-sky-700">
                  Profil Desa
                </p>
                <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0b0f19]">
                  <RevealLine>Membangun desa,</RevealLine>
                  <RevealLine delay={0.08} className="text-slate-500">
                    melayani dengan terbuka.
                  </RevealLine>
                </h2>
              </ScrollText>

              <RevealBlock className="space-y-6">
                <p className="text-[15px] leading-[1.72] text-slate-600 max-w-[48ch] text-pretty">
                  Pemerintah Desa Kadugenep memadukan tata kelola administrasi yang cepat,
                  pelestarian pertanian, dan penguatan ratusan bengkel pengrajin tas
                  mandiri di Kecamatan Petir, Kabupaten Serang.
                </p>

                <blockquote className="pl-4 border-l-2 border-slate-900/15 text-[14px] italic text-slate-700 max-w-[46ch]">
                  &ldquo;Mari bersama membangun Kadugenep yang religius, mandiri, dan
                  berdaya saing nasional.&rdquo;
                  <footer className="not-italic text-[12px] text-slate-500 mt-1.5 font-medium">
                    — H. M. Aopidi, Kepala Desa Kadugenep
                  </footer>
                </blockquote>

                <Link
                  href="/profil"
                  className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0b0f19] hover:text-sky-700 transition-colors pt-1"
                >
                  <span className="underline underline-offset-4 decoration-slate-900/25 group-hover:decoration-sky-700">
                    Lihat sambutan, balai desa & struktur SOTK
                  </span>
                  <ArrowUpRight
                    size={15}
                    weight="light"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </RevealBlock>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-[#f4f5f7] p-2 ring-1 ring-slate-900/[0.07] shadow-[0_28px_60px_-32px_rgba(15,23,42,0.16)]">
                <ScrollImageFrame
                  src="/images/kantor-desa-kadugenep.jpg"
                  alt="Kantor dan Balai Desa Kadugenep"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[16/11] rounded-[1.5rem]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Single signature dark moment: Sentra Tas */}
      <section className="bg-[#0b0f19] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-[2rem] bg-white/[0.06] p-2 ring-1 ring-white/12">
              <ScrollImageFrame
                src="/images/kerajinan-tas.jpg"
                alt="Pengrajin tas konveksi Desa Kadugenep"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="aspect-[4/3] rounded-[1.5rem] bg-slate-900"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <ScrollText className="space-y-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-amber-200">
                Potensi Unggulan
              </p>
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-white">
                <RevealLine>Desa Kecil</RevealLine>
                <RevealLine delay={0.08} className="text-white/65">
                  Seribu Mesin.
                </RevealLine>
              </h2>
            </ScrollText>

            <RevealBlock className="space-y-7">
              <p className="text-[15px] leading-[1.72] text-white/75 max-w-[48ch] text-pretty">
                Deru mesin jahit konveksi di rumah-rumah warga telah membentuk sentra
                industri tas mandiri yang memasok pasar grosir dan ritel dari Pulau Jawa
                hingga Sumatra.
              </p>

              <dl className="grid grid-cols-3 gap-6 pt-5 border-t border-white/12">
                <div>
                  <dd className="text-[20px] sm:text-[24px] font-semibold tabular-nums text-white">
                    15.000+
                  </dd>
                  <dt className="text-[12px] text-white/60 mt-0.5">Tas per bulan</dt>
                </div>
                <div>
                  <dd className="text-[20px] sm:text-[24px] font-semibold tabular-nums text-white">
                    340+
                  </dd>
                  <dt className="text-[12px] text-white/60 mt-0.5">Bengkel aktif</dt>
                </div>
                <div>
                  <dd className="text-[20px] sm:text-[24px] font-semibold text-white">
                    Nasional
                  </dd>
                  <dt className="text-[12px] text-white/60 mt-0.5">Jawa–Sumatra</dt>
                </div>
              </dl>

              <Link
                href="/potensi"
                className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-amber-50 active:scale-[0.98] text-[#0b0f19] pl-5 pr-1.5 py-1.5 text-[13.5px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <span>Jelajahi potensi desa</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0b0f19] text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} weight="light" />
                </span>
              </Link>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 5. Latest 4 articles (editorial magazine grid) */}
      <section className="bg-white border-b border-slate-900/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <ScrollText className="space-y-3">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-sky-700">
                Warta Terbaru
              </p>
              <h2 className="text-[clamp(1.9rem,3.8vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0b0f19]">
                <RevealLine>Kabar dari Kadugenep.</RevealLine>
              </h2>
            </ScrollText>

            <Link
              href="/berita"
              className="group self-start sm:self-end inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] hover:bg-[#0b0f19] text-[#0b0f19] hover:text-white ring-1 ring-slate-900/[0.08] px-5 py-2.5 text-[13px] font-medium transition-colors"
            >
              <span>Lihat semua ({articles.length})</span>
              <ArrowUpRight
                size={14}
                weight="light"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {featuredArticle && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Featured left article */}
              <RevealBlock className="lg:col-span-7">
                <Link href={`/berita/${featuredArticle.slug}`} className="group block space-y-5">
                  <ScrollImageFrame
                    src={featuredArticle.image || "/images/hero-kadugenep.jpg"}
                    alt={featuredArticle.title}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="aspect-[16/10] rounded-[1.75rem] ring-1 ring-slate-900/[0.08]"
                  />
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex items-center gap-2.5 text-[12px] text-slate-500">
                      <span className="font-medium text-sky-700">
                        {featuredArticle.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDateID(featuredArticle.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Eye size={14} weight="light" />
                        {featuredArticle.views}
                      </span>
                    </div>
                    <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#0b0f19] group-hover:text-sky-700 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-[14px] leading-[1.68] text-slate-600 line-clamp-2">
                      {featuredArticle.summary}
                    </p>
                  </div>
                </Link>
              </RevealBlock>

              {/* 3 compact stacked editorial rows */}
              <div className="lg:col-span-5 divide-y divide-slate-900/[0.08] border-t lg:border-t-0 border-slate-900/[0.08]">
                {sideArticles.map((art, i) => (
                  <RevealBlock key={art.id} delay={i * 0.06}>
                    <Link
                      href={`/berita/${art.slug}`}
                      className="group py-5 first:pt-5 lg:first:pt-0 last:pb-0 flex items-start gap-4"
                    >
                      <div className="relative w-24 h-24 sm:w-28 sm:h-24 rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/[0.07] shrink-0">
                        <ArticleImage
                          src={art.image}
                          alt={art.title}
                          sizes="112px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2 text-[11.5px] text-slate-500">
                          <span className="font-medium text-sky-700">{art.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDateID(art.date)}</span>
                        </div>
                        <h3 className="text-[15px] font-semibold tracking-[-0.015em] leading-snug text-[#0b0f19] line-clamp-2 group-hover:text-sky-700 transition-colors">
                          {art.title}
                        </h3>
                        <p className="text-[12px] text-slate-500 tabular-nums">
                          {art.views} dibaca
                        </p>
                      </div>
                    </Link>
                  </RevealBlock>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Compact APBDes & Layanan/Agenda gateway */}
      <section className="bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <RevealBlock className="lg:col-span-6">
            <div className="h-full p-7 sm:p-10 rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-sky-700">
                  APBDes 2026
                </p>
                <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0b0f19]">
                  Anggaran terbuka, diawasi bersama.
                </h2>
                <dl className="grid grid-cols-2 gap-6 pt-3 tabular-nums">
                  <div>
                    <dt className="text-[12px] text-slate-600">Pendapatan</dt>
                    <dd className="text-[19px] sm:text-[22px] font-semibold text-[#0b0f19] mt-0.5">
                      {formatRupiah(apbdesSummary.pendapatan)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-slate-600">Alokasi belanja</dt>
                    <dd className="text-[19px] sm:text-[22px] font-semibold text-[#0b0f19] mt-0.5">
                      {formatRupiah(apbdesSummary.belanja)}
                    </dd>
                  </div>
                </dl>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[12px] text-slate-600 tabular-nums">
                    <span>Serapan belanja</span>
                    <span className="font-semibold text-[#0b0f19]">
                      {apbdesSummary.serapan}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-700"
                      style={{ width: `${Math.min(100, apbdesSummary.serapan)}%` }}
                    />
                  </div>
                </div>
              </div>

              <Link
                href="/apbdes"
                className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0b0f19] hover:text-sky-700"
              >
                <span className="underline underline-offset-4 decoration-slate-900/25 group-hover:decoration-sky-700">
                  Buka laporan & baliho APBDes
                </span>
                <ArrowUpRight
                  size={15}
                  weight="light"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-6">
            <div className="h-full p-7 sm:p-10 rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="space-y-3">
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-sky-700">
                    Layanan & Agenda
                  </p>
                  <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#0b0f19]">
                    Urus surat dan sampaikan aspirasi.
                  </h2>
                  <p className="text-[14px] text-slate-600 leading-relaxed max-w-[46ch]">
                    Ajukan SKU, pengantar SKCK, domisili, dan SKTM secara daring, atau
                    kirim usulan langsung ke perangkat desa.
                  </p>
                </div>

                {upcomingAgenda.length > 0 && (
                  <ul className="divide-y divide-slate-900/[0.06] border-t border-slate-900/[0.06] text-[13px]">
                    {upcomingAgenda.map((ag) => (
                      <li
                        key={ag.id}
                        className="py-3 flex items-baseline justify-between gap-4"
                      >
                        <span className="font-medium text-[#0b0f19] line-clamp-1">
                          {ag.title}
                        </span>
                        <span className="text-[11.5px] font-mono text-slate-500 tabular-nums shrink-0">
                          {formatDateID(ag.date)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/layanan"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
                >
                  <span>Ajukan surat online</span>
                  <ArrowUpRight size={14} weight="light" />
                </Link>
                <Link
                  href="/layanan#aspirasi"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] hover:bg-slate-200/80 ring-1 ring-slate-900/[0.08] text-[#0b0f19] px-5 py-2.5 text-[13px] font-medium transition-colors"
                >
                  <span>Kirim aspirasi</span>
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
