"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, MagnifyingGlass } from "@phosphor-icons/react";
import { useVillageStore } from "@/lib/data-store";
import { formatDateID } from "@/lib/utils";
import { ArticleImage } from "@/components/ui/article-image";
import { PageIntro, RevealBlock } from "@/components/ui/motion";

const BASE_CATEGORIES = [
  "Semua",
  "Pemerintahan",
  "Pembangunan",
  "Kegiatan Warga",
  "Ekonomi & UMKM",
  "Pengumuman",
];
const PAGE_SIZE = 9;

export default function BeritaPage() {
  const { articles } = useVillageStore();
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = useMemo(() => {
    const extra = articles
      .map((a) => a.category)
      .filter((c) => c && !BASE_CATEGORIES.includes(c));
    return [...BASE_CATEGORIES, ...Array.from(new Set(extra))];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCat = selectedCategory === "Semua" || art.category === selectedCategory;
      const matchSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  const showFeatured = selectedCategory === "Semua" && !searchQuery.trim() && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const rest = showFeatured ? filtered.slice(1) : filtered;
  const visible = rest.slice(0, visibleCount);
  const hasMore = visible.length < rest.length;

  return (
    <div className="bg-gradient-to-b from-[#edf2f6] to-[#f4f2ec] text-[#081b2e] min-h-[70vh]">
      <PageIntro
        eyebrow="Publikasi Resmi"
        title="Warta & berita Desa Kadugenep."
        description="Kabar terkini seputar pembangunan, kebijakan pemerintah desa, pengumuman resmi, agenda warga, dan geliat ekonomi lokal."
        action={
          <div className="relative w-full lg:w-72">
            <MagnifyingGlass
              size={17}
              weight="light"
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              placeholder="Cari berita..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Cari berita atau warta"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#f4f5f7] ring-1 ring-slate-900/[0.1] text-[13px] text-[#0b0f19] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-700"
            />
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-14 space-y-10">
        {/* Category filter pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0b0f19] text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-900/[0.08] hover:text-[#0b0f19]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured lead article */}
        {featured && (
          <RevealBlock>
            <Link
              href={`/berita/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] bg-white ring-1 ring-slate-900/[0.07] overflow-hidden shadow-[0_24px_50px_-32px_rgba(15,23,42,0.16)]"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <ArticleImage
                  src={featured.image}
                  alt={featured.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-slate-500">
                    <span className="font-medium text-sky-700">{featured.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDateID(featured.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Eye size={14} weight="light" />
                      {featured.views}
                    </span>
                  </div>
                  <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#0b0f19] group-hover:text-sky-700 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[14px] leading-[1.68] text-slate-600 line-clamp-4">
                    {featured.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0b0f19]">
                  <span>Baca selengkapnya</span>
                  <ArrowUpRight
                    size={15}
                    weight="light"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </RevealBlock>
        )}

        {/* Article grid */}
        {filtered.length === 0 ? (
          <div className="p-14 text-center rounded-3xl bg-white ring-1 ring-slate-900/[0.07]">
            <p className="text-[15px] font-semibold text-[#0b0f19]">
              Tidak ada berita yang cocok.
            </p>
            <p className="text-[13px] text-slate-600 mt-1">
              Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((art) => (
              <article
                key={art.id}
                className="group flex flex-col rounded-3xl bg-white ring-1 ring-slate-900/[0.07] overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.16)]"
              >
                <Link
                  href={`/berita/${art.slug}`}
                  className="relative aspect-[16/10] bg-slate-100 overflow-hidden block"
                >
                  <ArticleImage
                    src={art.image}
                    alt={art.title}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[11.5px] text-slate-500">
                      <span className="font-medium text-sky-700">{art.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDateID(art.date)}</span>
                    </div>
                    <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] leading-snug text-[#0b0f19] line-clamp-2 group-hover:text-sky-700 transition-colors">
                      <Link href={`/berita/${art.slug}`}>{art.title}</Link>
                    </h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                      {art.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900/[0.06] flex items-center justify-between text-[12px] text-slate-500">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Eye size={14} weight="light" />
                      {art.views} dibaca
                    </span>
                    <Link
                      href={`/berita/${art.slug}`}
                      className="font-medium text-[#0b0f19] hover:text-sky-700 inline-flex items-center gap-1"
                    >
                      <span>Baca</span>
                      <ArrowUpRight size={13} weight="light" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-6 py-2.5 rounded-full bg-white hover:bg-[#0b0f19] text-[#0b0f19] hover:text-white ring-1 ring-slate-900/[0.12] text-[13px] font-medium transition-colors cursor-pointer"
            >
              Muat lebih banyak ({rest.length - visible.length} tersisa)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
