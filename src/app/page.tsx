"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Eye,
  MapPin,
  Plant,
  ShieldCheck,
  Tote,
  Users,
} from "@phosphor-icons/react";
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

function getCategoryTone(category: string) {
  const c = category.toLowerCase();
  if (c.includes("pembangunan")) return "bg-emerald-900/[0.08] text-emerald-800";
  if (c.includes("pengumuman")) return "bg-amber-500/[0.14] text-amber-900";
  if (c.includes("kegiatan")) return "bg-teal-700/[0.09] text-teal-800";
  if (c.includes("ekonomi") || c.includes("umkm")) return "bg-indigo-700/[0.08] text-indigo-800";
  return "bg-sky-700/[0.09] text-sky-800";
}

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
    <div className="flex flex-col w-full overflow-x-clip bg-[#f6f3ec] text-[#081b2e]">
      {/* 1. Full-bleed living rice-field videotron hero */}
      <LivingRiceHero />

      {/* 2. Official notice ribbon */}
      <CivicNoticeBar />

      {/* 3. Rich civic KPI strip (continues smoothly from the dark notice bar) */}
      <section className="relative bg-gradient-to-b from-[#061829] via-[#092136] to-[#081e2c] text-white border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_50%_100%_at_20%_0%,rgba(245,158,11,0.08),transparent),radial-gradient(ellipse_50%_100%_at_80%_100%,rgba(16,185,129,0.1),transparent)]"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-7 sm:py-9 lg:pr-8 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sky-400/12 text-sky-300 ring-1 ring-sky-400/20">
                  <Users size={16} weight="light" />
                </span>
                <dt className="text-[12px] font-medium text-white/70">Jumlah penduduk</dt>
              </div>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white tabular-nums">
                <Counter end={profile.stats.population} duration={1.8} />
              </dd>
              <p className="text-[12px] text-sky-200/75 tabular-nums">
                {profile.stats.families.toLocaleString("id-ID")} kepala keluarga
              </p>
            </div>

            <div className="py-7 sm:py-9 pl-6 lg:px-8 border-l lg:border-l-0 border-white/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amber-400/12 text-amber-300 ring-1 ring-amber-400/20">
                  <Tote size={16} weight="light" />
                </span>
                <dt className="text-[12px] font-medium text-white/70">Sentra konveksi</dt>
              </div>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-amber-200 tabular-nums">
                <Counter end={profile.stats.bagCraftsmen} duration={1.6} suffix="+" />
              </dd>
              <p className="text-[12px] text-amber-100/70">Unit bengkel mesin tas</p>
            </div>

            <div className="py-7 sm:py-9 lg:px-8 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-400/12 text-emerald-300 ring-1 ring-emerald-400/20">
                  <Plant size={16} weight="light" />
                </span>
                <dt className="text-[12px] font-medium text-white/70">Lahan pertanian</dt>
              </div>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-emerald-200 tabular-nums">
                <Counter end={120} duration={1.5} suffix=" Ha" />
              </dd>
              <p className="text-[12px] text-emerald-100/70">Sawah irigasi produktif</p>
            </div>

            <div className="py-7 sm:py-9 pl-6 lg:pl-8 border-l lg:border-l-0 border-white/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-teal-400/12 text-teal-200 ring-1 ring-teal-400/20">
                  <ShieldCheck size={16} weight="light" />
                </span>
                <dt className="text-[12px] font-medium text-white/70">Transparansi</dt>
              </div>
              <dd className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white tabular-nums">
                <Counter end={100} duration={1.6} suffix="%" />
              </dd>
              <p className="text-[12px] text-teal-100/70">APBDes terbuka untuk publik</p>
            </div>
          </dl>
        </div>
      </section>

      {/* 4. Warm textured editorial profile split */}
      <section className="relative bg-gradient-to-br from-[#ede6d7] via-[#f6f2e8] to-[#e1ece6] border-b border-emerald-950/[0.1] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(8,27,46,0.065)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,#000_55%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-0 w-[620px] h-[460px] bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.14),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-0 w-[620px] h-[460px] bg-[radial-gradient(ellipse_at_center,rgba(5,150,105,0.16),transparent_68%)]"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-7">
            <ScrollText className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-950/[0.07] ring-1 ring-emerald-900/15 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-900">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
                Profil Desa
              </span>
              <h2 className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#081b2e]">
                <RevealLine>Membangun desa,</RevealLine>
                <RevealLine delay={0.08} className="text-emerald-800">
                  melayani dengan terbuka.
                </RevealLine>
              </h2>
            </ScrollText>

            <RevealBlock className="space-y-6">
              <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-slate-700 max-w-[48ch] text-pretty">
                Pemerintah Desa Kadugenep memadukan tata kelola administrasi yang cepat,
                pelestarian pertanian, dan penguatan ratusan bengkel pengrajin tas mandiri
                di Kecamatan Petir, Kabupaten Serang.
              </p>

              <div className="flex flex-wrap gap-2 text-[12px] font-medium">
                <span className="px-3 py-1 rounded-full bg-emerald-900/[0.09] text-emerald-950 ring-1 ring-emerald-900/15">
                  Transparansi APBDes
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-600/[0.11] text-amber-950 ring-1 ring-amber-700/20">
                  UMKM Tas Mandiri
                </span>
                <span className="px-3 py-1 rounded-full bg-sky-800/[0.09] text-sky-950 ring-1 ring-sky-900/15">
                  Surat Digital 24 Jam
                </span>
              </div>

              {/* Framed Kepala Desa quote */}
              <div className="p-5 rounded-3xl bg-white/90 ring-1 ring-amber-900/10 shadow-[0_18px_40px_-28px_rgba(8,27,46,0.18)] border-l-[3px] border-l-amber-500 flex items-start gap-4 max-w-lg">
                <div className="relative w-12 h-14 rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/10 shrink-0">
                  <Image
                    src="/images/kepala-desa-aopidi.jpg"
                    alt="H. M. Aopidi"
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <blockquote className="text-[13.5px] leading-relaxed text-slate-700 italic">
                  &ldquo;Mari bersama membangun Kadugenep yang religius, mandiri, dan
                  berdaya saing nasional.&rdquo;
                  <footer className="not-italic text-[12px] text-[#081b2e] font-semibold mt-1.5">
                    H. M. Aopidi{" "}
                    <span className="font-normal text-slate-500">· Kepala Desa</span>
                  </footer>
                </blockquote>
              </div>

              <div className="pt-1">
                <Link
                  href="/profil"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#081b2e] hover:bg-emerald-900 active:scale-[0.98] text-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium shadow-[0_14px_30px_-14px_rgba(8,27,46,0.45)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  <span>Lihat sambutan & struktur SOTK</span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/12 text-amber-200 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={14} weight="light" />
                  </span>
                </Link>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -bottom-3 top-6 rounded-[2.25rem] bg-gradient-to-tr from-emerald-900/20 via-amber-500/15 to-sky-800/15 blur-xl"
            />
            <div className="relative rounded-[2rem] bg-gradient-to-b from-[#0a2236] to-[#071926] p-2.5 ring-1 ring-amber-200/20 shadow-[0_34px_70px_-30px_rgba(6,24,38,0.48)]">
              <ScrollImageFrame
                src="/images/kantor-desa-kadugenep.jpg"
                alt="Kantor dan Balai Desa Kadugenep"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="aspect-[16/11] rounded-[1.45rem] ring-1 ring-white/10"
                imgClassName="brightness-[1.12] contrast-[1.05] saturate-[1.1]"
              />
              <div className="px-3.5 pt-3.5 pb-1.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <MapPin size={14} weight="light" className="text-amber-300" />
                  Balai Desa Kadugenep · Petir, Serang
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/25 px-2.5 py-0.5 text-[11px] font-medium tabular-nums">
                  <Clock size={12} weight="light" />
                  08:00–16:00 WIB
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature dark emerald-navy showcase: Sentra Tas */}
      <section className="relative bg-gradient-to-br from-[#061826] via-[#092434] to-[#062321] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 w-[620px] h-[460px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.12),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[520px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12),transparent_68%)]"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-[2rem] bg-white/[0.06] p-2.5 ring-1 ring-amber-200/15 shadow-[0_32px_64px_-32px_rgba(0,0,0,0.6)]">
              <ScrollImageFrame
                src="/images/kerajinan-tas.jpg"
                alt="Pengrajin tas konveksi Desa Kadugenep"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="aspect-[4/3] rounded-[1.45rem] bg-slate-900"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <ScrollText className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-300/12 ring-1 ring-amber-300/25 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                Potensi Unggulan
              </span>
              <h2 className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-white">
                <RevealLine>Desa Kecil</RevealLine>
                <RevealLine delay={0.08} className="text-amber-200">
                  Seribu Mesin.
                </RevealLine>
              </h2>
            </ScrollText>

            <RevealBlock className="space-y-7">
              <p className="text-[15px] leading-[1.72] text-slate-200/85 max-w-[48ch] text-pretty">
                Deru mesin jahit konveksi di rumah-rumah warga telah membentuk sentra
                industri tas mandiri yang memasok pasar grosir dan ritel dari Pulau Jawa
                hingga Sumatra.
              </p>

              <dl className="grid grid-cols-3 gap-6 pt-5 border-t border-white/14">
                <div>
                  <dd className="text-[20px] sm:text-[25px] font-semibold tabular-nums text-amber-200">
                    15.000+
                  </dd>
                  <dt className="text-[12px] text-white/70 mt-0.5">Tas per bulan</dt>
                </div>
                <div>
                  <dd className="text-[20px] sm:text-[25px] font-semibold tabular-nums text-emerald-200">
                    340+
                  </dd>
                  <dt className="text-[12px] text-white/70 mt-0.5">Bengkel aktif</dt>
                </div>
                <div>
                  <dd className="text-[20px] sm:text-[25px] font-semibold text-white">
                    Nasional
                  </dd>
                  <dt className="text-[12px] text-white/70 mt-0.5">Jawa–Sumatra</dt>
                </div>
              </dl>

              <Link
                href="/potensi"
                className="group inline-flex items-center gap-3 rounded-full bg-amber-300 hover:bg-amber-200 active:scale-[0.98] text-[#061826] pl-5 pr-1.5 py-1.5 text-[13.5px] font-semibold shadow-[0_14px_30px_-14px_rgba(245,158,11,0.45)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <span>Jelajahi potensi desa</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#061826] text-amber-200 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} weight="light" />
                </span>
              </Link>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 6. Latest 4 articles on rich cool-mist canvas */}
      <section className="relative bg-gradient-to-b from-[#dce7ef] via-[#e7eff5] to-[#dfe9e7] border-b border-slate-900/[0.1] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(8,27,46,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,27,46,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[580px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.12),transparent_70%)]"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <ScrollText className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-800/[0.08] ring-1 ring-sky-800/15 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sky-900">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-600" aria-hidden="true" />
                Warta Terbaru
              </span>
              <h2 className="text-[clamp(1.95rem,3.8vw,3.1rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#081b2e]">
                <RevealLine>Kabar dari Kadugenep.</RevealLine>
              </h2>
            </ScrollText>

            <Link
              href="/berita"
              className="group self-start sm:self-end inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#081b2e] text-[#081b2e] hover:text-white ring-1 ring-slate-900/[0.1] shadow-xs px-5 py-2.5 text-[13px] font-medium transition-colors"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
              <RevealBlock className="lg:col-span-7">
                <Link
                  href={`/berita/${featuredArticle.slug}`}
                  className="group block rounded-[2rem] bg-white ring-1 ring-slate-900/[0.08] shadow-[0_22px_48px_-30px_rgba(8,27,46,0.18)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_28px_60px_-28px_rgba(8,27,46,0.26)]"
                >
                  <ScrollImageFrame
                    src={featuredArticle.image || "/images/hero-kadugenep.jpg"}
                    alt={featuredArticle.title}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="aspect-[16/10]"
                  />
                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-slate-500">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${getCategoryTone(
                          featuredArticle.category
                        )}`}
                      >
                        {featuredArticle.category}
                      </span>
                      <span>{formatDateID(featuredArticle.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Eye size={14} weight="light" />
                        {featuredArticle.views}
                      </span>
                    </div>
                    <h3 className="text-[21px] sm:text-[25px] font-semibold tracking-[-0.025em] leading-[1.22] text-[#081b2e] group-hover:text-emerald-800 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-[14px] leading-[1.68] text-slate-600 line-clamp-2">
                      {featuredArticle.summary}
                    </p>
                  </div>
                </Link>
              </RevealBlock>

              <div className="lg:col-span-5 space-y-4">
                {sideArticles.map((art, i) => (
                  <RevealBlock key={art.id} delay={i * 0.06}>
                    <Link
                      href={`/berita/${art.slug}`}
                      className="group p-4 rounded-3xl bg-white ring-1 ring-slate-900/[0.07] shadow-[0_14px_32px_-24px_rgba(8,27,46,0.14)] hover:shadow-[0_20px_40px_-24px_rgba(8,27,46,0.22)] hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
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
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                          <span
                            className={`px-2 py-0.5 rounded-full font-medium ${getCategoryTone(
                              art.category
                            )}`}
                          >
                            {art.category}
                          </span>
                          <span>{formatDateID(art.date)}</span>
                        </div>
                        <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] leading-snug text-[#081b2e] line-clamp-2 group-hover:text-emerald-800 transition-colors">
                          {art.title}
                        </h3>
                        <p className="text-[11.5px] text-slate-500 tabular-nums">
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

      {/* 7. APBDes (rich deep card) & Layanan/Agenda (warm ivory card) */}
      <section className="relative bg-gradient-to-br from-[#d9e7e0] via-[#e9e4d7] to-[#e1eae6] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(8,27,46,0.06)_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <RevealBlock className="lg:col-span-6">
            <div className="relative h-full p-7 sm:p-10 rounded-[2rem] bg-gradient-to-br from-[#071c2c] via-[#0a2738] to-[#082c2a] text-white ring-1 ring-white/10 shadow-[0_28px_60px_-30px_rgba(7,28,44,0.45)] overflow-hidden flex flex-col justify-between gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 bg-[radial-gradient(circle,rgba(16,185,129,0.2),transparent_70%)]"
              />
              <div className="relative space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/12 ring-1 ring-emerald-400/25 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
                  APBDes 2026
                </span>
                <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                  Anggaran terbuka, diawasi bersama.
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 tabular-nums">
                  <div className="p-4 rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                    <dt className="text-[12px] text-white/65">Pendapatan</dt>
                    <dd className="text-[18px] sm:text-[20px] font-semibold text-emerald-200 mt-1">
                      {formatRupiah(apbdesSummary.pendapatan)}
                    </dd>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                    <dt className="text-[12px] text-white/65">Alokasi belanja</dt>
                    <dd className="text-[18px] sm:text-[20px] font-semibold text-amber-200 mt-1">
                      {formatRupiah(apbdesSummary.belanja)}
                    </dd>
                  </div>
                </dl>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[12px] text-white/75 tabular-nums">
                    <span>Serapan belanja</span>
                    <span className="font-semibold text-emerald-200">
                      {apbdesSummary.serapan}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300"
                      style={{ width: `${Math.min(100, apbdesSummary.serapan)}%` }}
                    />
                  </div>
                </div>
              </div>

              <Link
                href="/apbdes"
                className="relative group inline-flex items-center gap-2 text-[13.5px] font-medium text-amber-200 hover:text-white transition-colors"
              >
                <span className="underline underline-offset-4 decoration-amber-200/40 group-hover:decoration-white">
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
            <div className="relative h-full p-7 sm:p-10 rounded-[2rem] bg-white ring-1 ring-emerald-950/[0.1] shadow-[0_28px_60px_-30px_rgba(8,27,46,0.2)] overflow-hidden flex flex-col justify-between gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-700 via-amber-400 to-sky-700"
              />
              <div className="space-y-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/[0.12] ring-1 ring-amber-600/20 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-amber-900">
                    Layanan & Agenda
                  </span>
                  <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#081b2e]">
                    Urus surat dan sampaikan aspirasi.
                  </h2>
                  <p className="text-[14px] text-slate-600 leading-relaxed max-w-[46ch]">
                    Ajukan SKU, pengantar SKCK, domisili, dan SKTM secara daring, atau
                    kirim usulan langsung ke perangkat desa.
                  </p>
                </div>

                {upcomingAgenda.length > 0 && (
                  <ul className="divide-y divide-slate-900/[0.07] border-t border-slate-900/[0.07] text-[13px]">
                    {upcomingAgenda.map((ag) => (
                      <li
                        key={ag.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <span className="font-medium text-[#081b2e] line-clamp-1">
                          {ag.title}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#f4f1ea] text-amber-950 tabular-nums shrink-0">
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
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
                >
                  <span>Ajukan surat online</span>
                  <ArrowUpRight size={14} weight="light" />
                </Link>
                <Link
                  href="/layanan#aspirasi"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] hover:bg-amber-100/70 ring-1 ring-amber-900/12 text-[#081b2e] px-5 py-2.5 text-[13px] font-medium transition-colors"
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
