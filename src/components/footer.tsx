import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  PhoneCall,
  EnvelopeSimple,
  InstagramLogo,
  YoutubeLogo,
  FacebookLogo,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/desakadugenep",
    Icon: InstagramLogo,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@desakadugenep",
    Icon: YoutubeLogo,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/desakadugenep",
    Icon: FacebookLogo,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@desakadugenep",
    Icon: TiktokLogo,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/6283857178552?text=Halo%20Admin%20Desa%20Kadugenep",
    Icon: WhatsappLogo,
  },
];

const SERVICE_LINKS = [
  { label: "Permohonan Surat", href: "/layanan" },
  { label: "Transparansi APBDes", href: "/#apbdes" },
  { label: "Sentra Tas UMKM", href: "/#potensi" },
  { label: "Warta Desa", href: "/#berita" },
];

const OFFICE_HOURS = [
  { day: "Senin – Kamis", time: "08:00–16:00 WIB", online: false },
  { day: "Jumat", time: "08:00–11:30 & 13:30–16:00 WIB", online: false },
  { day: "Sabtu – Minggu", time: "Online 24 jam", online: true },
];

const QUICK_CONTACTS = [
  { label: "Bhabinkamtibmas", phone: "0813-8822-1919", href: "tel:+6281388221919" },
  { label: "Puskesmas Petir", phone: "0254-849-0118", href: "tel:+622548490118" },
];

const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

export function Footer() {
  return (
    <footer className="relative bg-white text-[#0b0f19] border-t border-slate-900/[0.08] overflow-hidden">
      {/* Subtle architectural top light falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(15,23,42,0.032),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-56 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-700/35 to-transparent"
      />

      {/* Extra bottom clearance keeps the bottom row clear of the floating Desa AI button. */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-28 md:pt-24 md:pb-24">
        {/* Top tier: Identity & Double-bezel Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-14 lg:pb-16">
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/[0.03] ring-1 ring-slate-900/[0.08] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-700" aria-hidden="true" />
                Portal Resmi Pemerintah Desa
              </span>

              <div className="flex items-center gap-4">
                {/* Double-bezel seal frame: keeps the crest's opaque white background seamless */}
                <div className="shrink-0 w-[58px] h-[68px] rounded-[18px] bg-[#f3f4f6] p-1 ring-1 ring-slate-900/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(15,23,42,0.18)]">
                  <div className="relative w-full h-full rounded-[13px] bg-white ring-1 ring-slate-900/[0.04]">
                    <Image
                      src="/images/logo-serang.png"
                      alt="Lambang Kabupaten Serang"
                      fill
                      sizes="48px"
                      className="object-contain p-1.5"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#0b0f19] leading-[1.12] text-balance">
                    Pemerintah Desa Kadugenep
                  </h2>
                  <p className="text-[13px] font-medium text-slate-500">
                    Kecamatan Petir · Kabupaten Serang · Banten 42172
                  </p>
                </div>
              </div>

              <p className="text-[14px] leading-[1.7] text-slate-600 max-w-[42ch] text-pretty">
                Desa Kecil Seribu Mesin. Sentra industri kreatif kerajinan konveksi tas
                mandiri terbesar di Banten. Melayani warga dengan dedikasi, transparansi,
                dan digitalisasi.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 mb-3">
                Kanal resmi
              </p>
              <div className="flex flex-wrap items-center gap-2.5" aria-label="Media sosial resmi">
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f4f5f7] text-slate-700 ring-1 ring-slate-900/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-[#0b0f19] hover:text-white hover:ring-[#0b0f19] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(11,15,25,0.45)] active:scale-95 transition-all duration-300 ${ease} ${focusRing}`}
                  >
                    <Icon size={18} weight="light" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div id="peta-wilayah" className="lg:col-span-7 scroll-mt-24">
            <div className="rounded-[2rem] bg-[#f4f5f7] p-2 ring-1 ring-slate-900/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_30px_60px_-30px_rgba(15,23,42,0.16),0_6px_18px_-8px_rgba(15,23,42,0.06)]">
              <div className="w-full h-[215px] sm:h-[260px] rounded-[1.5rem] overflow-hidden bg-white ring-1 ring-slate-900/[0.08]">
                <iframe
                  src="https://maps.google.com/maps?q=Kantor+Desa+Kadugenep,+Petir,+Serang,+Banten&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 saturate-[0.76] contrast-[1.03]"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi Kantor Desa Kadugenep"
                />
              </div>

              <div className="px-3 sm:px-4 pt-3 pb-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-slate-600 ring-1 ring-slate-900/[0.07] shrink-0">
                    <MapPin size={14} weight="light" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#0b0f19] leading-tight">
                      Balai Desa Kadugenep
                    </p>
                    <p className="font-mono text-[11px] text-slate-600 tabular-nums mt-0.5">
                      6°14&apos;22.1&quot;S 106°11&apos;06.8&quot;E
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href="https://wa.me/6283857178552?text=Halo%20Pemerintah%20Desa%20Kadugenep,%20saya%20ingin%20menanyakan%20rute%20lokasi%20kantor%20desa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-[12.5px] font-medium text-slate-700 hover:text-sky-700 hover:underline underline-offset-4 rounded-sm transition-colors duration-200 ${focusRing}`}
                  >
                    Tanya rute
                  </a>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Kantor+Desa+Kadugenep+Kecamatan+Petir+Kabupaten+Serang+Banten"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-2.5 rounded-full bg-[#0b0f19] hover:bg-slate-800 active:scale-[0.98] text-white pl-4 pr-1.5 py-1.5 text-[12.5px] font-medium shadow-[0_10px_22px_-10px_rgba(11,15,25,0.5)] transition-all duration-300 ${ease} ${focusRing}`}
                  >
                    <span>Petunjuk arah</span>
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/12 text-white transition-transform duration-300 ${ease} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105`}
                    >
                      <ArrowUpRight size={13} weight="light" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle tier: Structured directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_2.2fr_1.55fr_1.2fr] gap-x-8 xl:gap-x-10 gap-y-10 py-12 lg:py-14 border-t border-slate-900/[0.08]">
          <nav aria-label="Tautan layanan utama">
            <h3 className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#0b0f19] mb-4">
              Layanan
            </h3>
            <ul className="space-y-3 text-[13.5px] text-slate-600">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group inline-flex items-center gap-1 hover:text-[#0b0f19] rounded-sm transition-colors duration-200 ${focusRing}`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      weight="light"
                      aria-hidden="true"
                      className={`text-slate-400 opacity-0 -translate-x-1 transition-all duration-300 ${ease} group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#0b0f19]`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#0b0f19] mb-4">
              Jam layanan
            </h3>
            <dl className="rounded-2xl bg-[#f7f8fa] px-4 xl:px-5 py-3.5 ring-1 ring-slate-900/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] divide-y divide-slate-900/[0.06] text-[13px]">
              {OFFICE_HOURS.map(({ day, time, online }) => (
                <div
                  key={day}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0.5 last:pb-0.5"
                >
                  <dt className="text-slate-600 whitespace-nowrap">{day}</dt>
                  <dd className="text-right tabular-nums">
                    {online ? (
                      <span className="inline-flex items-center rounded-full bg-sky-700/[0.08] px-2.5 py-0.5 text-[11.5px] font-medium text-sky-800">
                        {time}
                      </span>
                    ) : (
                      <span className="font-medium text-[#0b0f19] whitespace-nowrap">{time}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#0b0f19] mb-4">
              Kontak kantor
            </h3>
            <address className="not-italic space-y-3 text-[13px] text-slate-600">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  size={15}
                  weight="light"
                  aria-hidden="true"
                  className="text-slate-400 shrink-0 mt-0.5"
                />
                <span>Jl. Raya Petir – Serang Km. 3, Kadugenep, Serang 42172</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  size={15}
                  weight="light"
                  aria-hidden="true"
                  className="text-slate-400 shrink-0"
                />
                <a
                  href="tel:+622548492101"
                  className={`tabular-nums text-slate-700 hover:text-[#0b0f19] hover:underline underline-offset-4 rounded-sm transition-colors duration-200 ${focusRing}`}
                >
                  (0254) 849-2101
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <WhatsappLogo
                  size={15}
                  weight="light"
                  aria-hidden="true"
                  className="text-slate-400 shrink-0"
                />
                <span>
                  <a
                    href="https://wa.me/6283857178552"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tabular-nums text-slate-700 hover:text-[#0b0f19] hover:underline underline-offset-4 rounded-sm transition-colors duration-200 ${focusRing}`}
                  >
                    0838-5717-8552
                  </a>{" "}
                  <span className="text-[12px] text-slate-500">(Warga)</span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <EnvelopeSimple
                  size={15}
                  weight="light"
                  aria-hidden="true"
                  className="text-slate-400 shrink-0"
                />
                <a
                  href="mailto:kantor@kadugenep.desa.id"
                  className={`text-slate-700 hover:text-[#0b0f19] hover:underline underline-offset-4 rounded-sm transition-colors duration-200 break-all ${focusRing}`}
                >
                  kantor@kadugenep.desa.id
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-[12.5px] font-semibold tracking-[-0.01em] text-[#0b0f19] mb-4">
              Kontak cepat
            </h3>
            <div className="space-y-2.5">
              {QUICK_CONTACTS.map(({ label, phone, href }) => (
                <a
                  key={label}
                  href={href}
                  className={`group flex items-center justify-between gap-2 rounded-2xl bg-[#f7f8fa] hover:bg-[#0b0f19] px-4 py-3 ring-1 ring-slate-900/[0.06] hover:ring-[#0b0f19] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_12px_24px_-12px_rgba(11,15,25,0.4)] active:scale-[0.99] transition-all duration-300 ${ease} ${focusRing}`}
                >
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-slate-600 group-hover:text-slate-300 transition-colors">
                      {label}
                    </p>
                    <p className="text-[13.5px] font-semibold tabular-nums text-[#0b0f19] group-hover:text-white transition-colors mt-0.5">
                      {phone}
                    </p>
                  </div>
                  <PhoneCall
                    size={16}
                    weight="light"
                    aria-hidden="true"
                    className="text-slate-400 group-hover:text-white shrink-0 transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom tier: Legal & utility */}
        <div className="pt-7 border-t border-slate-900/[0.08] flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between text-[12px] text-slate-500">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
            <p>
              © {new Date().getFullYear()} Pemerintah Desa Kadugenep, Kec. Petir, Kab.
              Serang. Hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-3 text-slate-600">
              <Link
                href="/admin"
                className={`hover:text-[#0b0f19] hover:underline underline-offset-4 rounded-sm transition-colors duration-200 ${focusRing}`}
              >
                Portal Administrator
              </Link>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <Link
                href="/invoice"
                title="Invoice Pengadaan Web (Wahyu Utomo)"
                className={`hover:text-[#0b0f19] hover:underline underline-offset-4 rounded-sm transition-colors duration-200 ${focusRing}`}
              >
                Invoice Pengadaan Web
              </Link>
            </div>
          </div>

          <p className="font-medium tracking-[-0.005em] text-[#0b0f19]">
            Sepi Ing Pamrih Rame Ing Gawe
          </p>
        </div>
      </div>
    </footer>
  );
}
