"use client";

import React from "react";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { useVillageStore } from "@/lib/data-store";
import { OverlappingStack, SAMPLE_STACK_CARDS } from "@/components/ui/overlapping-stack";
import {
  PageIntro,
  RevealBlock,
  RevealLine,
  ScrollImageFrame,
} from "@/components/ui/motion";

const BAG_PRODUCTS = [
  {
    title: "Tas Ransel & Sekolah",
    desc: "Bahan cordura dan kanvas tahan air untuk kebutuhan harian maupun grosir.",
  },
  {
    title: "Tas Seminar & Kantor",
    desc: "Pesanan khusus lengkap dengan bordir dan sablon logo instansi.",
  },
  {
    title: "Tas Carrier & Outdoor",
    desc: "Jahitan bar-tack presisi yang dirancang untuk beban perjalanan berat.",
  },
  {
    title: "Tote Bag & Cinderamata",
    desc: "Desain modern untuk suvenir acara, komunitas, dan merek lokal.",
  },
];

export default function PotensiPage() {
  const { profile } = useVillageStore();
  const waHref = `https://wa.me/62${profile.whatsapp.replace(/[^0-9]/g, "").replace(/^62/, "").replace(/^0/, "")}?text=Halo%20Pengurus%20UMKM%20Desa%20Kadugenep,%20saya%20tertarik%20dengan%20produk%20tas%20lokal.`;

  return (
    <div className="bg-white text-[#0b0f19]">
      <PageIntro
        eyebrow="Potensi & Ekonomi Lokal"
        title="Desa Kecil Seribu Mesin."
        description="Perpaduan sentra kerajinan konveksi tas mandiri terbesar di Banten dengan 120 hektare hamparan sawah irigasi yang produktif."
        action={
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 text-white px-5 py-2.5 text-[13px] font-medium transition-colors"
          >
            <WhatsappLogo size={16} weight="light" />
            <span>Pesan katalog UMKM</span>
            <ArrowUpRight size={14} weight="light" />
          </a>
        }
      />

      {/* Signature Sentra Tas showcase */}
      <section id="sentra-tas" className="scroll-mt-24 bg-gradient-to-br from-[#061826] via-[#092434] to-[#062321] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] bg-white/[0.06] p-2 ring-1 ring-white/12">
              <ScrollImageFrame
                src="/images/kerajinan-tas.jpg"
                alt="Pengrajin tas Desa Kadugenep dengan mesin jahit konveksi"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
                className="aspect-[4/3] rounded-[1.5rem] bg-slate-900"
              />
              <div className="px-3.5 pt-3.5 pb-1.5 flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-white">
                  Bengkel Konveksi Mandiri Kadugenep
                </p>
                <p className="text-[12px] text-amber-200 tabular-nums">
                  15.000+ tas / bulan
                </p>
              </div>
            </div>
          </div>

          <RevealBlock className="lg:col-span-6 space-y-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-amber-200">
              Episentrum Industri Tas Banten
            </p>
            <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              <RevealLine>Mengapa dijuluki</RevealLine>
              <RevealLine delay={0.08} className="text-amber-200">
                Desa Kecil Seribu Mesin?
              </RevealLine>
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.72] text-white/75 max-w-[54ch]">
              Hampir di setiap sudut rumah warga terdengar deru ritmis mesin jahit
              konveksi. Keterampilan lintas generasi ini melahirkan ekosistem industri
              kreatif mandiri yang memasok tas ke pasar grosir dan ritel di Jawa hingga
              Sumatra.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {BAG_PRODUCTS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-white/[0.05] ring-1 ring-white/10 space-y-1"
                >
                  <h3 className="text-[13.5px] font-semibold text-white">{item.title}</h3>
                  <p className="text-[12.5px] text-white/65 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Interactive pillar stack */}
      <div className="bg-[#f5f5f7]">
        <OverlappingStack cards={SAMPLE_STACK_CARDS} />
      </div>
    </div>
  );
}
