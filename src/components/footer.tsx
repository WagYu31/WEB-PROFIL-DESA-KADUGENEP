import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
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
  { day: "Senin – Kamis", time: "08:00–16:00 WIB", highlight: false },
  { day: "Jumat", time: "08:00–11:30 & 13:30–16:00 WIB", highlight: false },
  { day: "Sabtu – Minggu", time: "Layanan online 24 jam", highlight: true },
];

const QUICK_CONTACTS = [
  { label: "Bhabinkamtibmas", phone: "0813-8822-1919", href: "tel:+6281388221919" },
  { label: "Puskesmas Petir", phone: "0254-849-0118", href: "tel:+622548490118" },
];

const linkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 rounded-sm";

export function Footer() {
  return (
    <footer className="bg-[#f5f5f7] text-[#1d1d1f] border-t border-[#d2d2d7]">
      {/* Extra bottom clearance keeps the bottom row clear of the floating Desa AI button. */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-14 pb-24 md:pt-20 md:pb-20">
        {/* Top tier: Identity & Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-black/[0.08]">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="relative w-10 h-12 shrink-0">
                  <Image
                    src="/images/logo-serang.png"
                    alt="Lambang Kabupaten Serang"
                    fill
                    sizes="40px"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <div>
                  <h2 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-[#1d1d1f] leading-tight">
                    Pemerintah Desa Kadugenep
                  </h2>
                  <p className="text-[13px] text-[#6e6e73] mt-0.5">
                    Kecamatan Petir · Kabupaten Serang · Banten 42172
                  </p>
                </div>
              </div>

              <p className="text-[13.5px] leading-[1.65] text-[#424245] max-w-[44ch] text-pretty">
                Desa Kecil Seribu Mesin. Sentra industri kreatif kerajinan konveksi tas
                mandiri terbesar di Banten. Melayani warga dengan dedikasi, transparansi,
                dan digitalisasi.
              </p>
            </div>

            <div className="flex items-center gap-2" aria-label="Media sosial resmi">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/[0.05] text-[#424245] hover:bg-[#1d1d1f] hover:text-white active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  <Icon size={17} weight="regular" />
                </a>
              ))}
            </div>
          </div>

          <div id="peta-wilayah" className="lg:col-span-7 scroll-mt-24">
            <div className="w-full h-[210px] sm:h-[230px] rounded-2xl overflow-hidden bg-white ring-1 ring-black/[0.08]">
              <iframe
                src="https://maps.google.com/maps?q=Kantor+Desa+Kadugenep,+Petir,+Serang,+Banten&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 saturate-[0.72] contrast-[1.02]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Kantor Desa Kadugenep"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
              <p className="text-[12px] text-[#6e6e73] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-[#424245]">Balai Desa Kadugenep</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11.5px] tabular-nums">
                  6°14&apos;22.1&quot;S 106°11&apos;06.8&quot;E
                </span>
              </p>

              <div className="flex items-center gap-4">
                <a
                  href="https://wa.me/6283857178552?text=Halo%20Pemerintah%20Desa%20Kadugenep,%20saya%20ingin%20menanyakan%20rute%20lokasi%20kantor%20desa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-[12.5px] font-medium text-sky-700 hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                >
                  Tanya rute
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Kantor+Desa+Kadugenep+Kecamatan+Petir+Kabupaten+Serang+Banten"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] hover:bg-[#3a3a3c] active:scale-[0.98] text-white px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  <span>Petunjuk arah</span>
                  <ArrowUpRight size={13} weight="regular" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Middle tier: Structured directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_2.15fr_1.65fr_1fr] gap-x-10 gap-y-9 py-10">
          <nav aria-label="Tautan layanan utama">
            <h3 className="text-[12px] font-semibold tracking-[-0.005em] text-[#1d1d1f] mb-3.5">
              Layanan
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#424245]">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[-0.005em] text-[#1d1d1f] mb-3.5">
              Jam layanan
            </h3>
            <dl className="divide-y divide-black/[0.06] text-[13px]">
              {OFFICE_HOURS.map(({ day, time, highlight }) => (
                <div
                  key={day}
                  className="flex items-baseline justify-between gap-4 py-2 first:pt-0 last:pb-0"
                >
                  <dt className="text-[#424245] whitespace-nowrap">{day}</dt>
                  <dd
                    className={`text-right tabular-nums ${
                      highlight ? "text-sky-700 font-medium" : "text-[#1d1d1f]"
                    }`}
                  >
                    {time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[-0.005em] text-[#1d1d1f] mb-3.5">
              Kontak kantor
            </h3>
            <address className="not-italic space-y-2.5 text-[13px] text-[#424245]">
              <p className="leading-relaxed">
                Jl. Raya Petir – Serang Km. 3, Kadugenep, Serang 42172
              </p>
              <p>
                <a
                  href="tel:+622548492101"
                  className={`tabular-nums hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                >
                  (0254) 849-2101
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/6283857178552"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`tabular-nums hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                >
                  0838-5717-8552
                </a>{" "}
                <span className="text-[12px] text-[#6e6e73]">(WhatsApp warga)</span>
              </p>
              <p>
                <a
                  href="mailto:kantor@kadugenep.desa.id"
                  className={`hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                >
                  kantor@kadugenep.desa.id
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[-0.005em] text-[#1d1d1f] mb-3.5">
              Kontak cepat
            </h3>
            <dl className="space-y-3 text-[13px]">
              {QUICK_CONTACTS.map(({ label, phone, href }) => (
                <div key={label}>
                  <dt className="text-[12px] text-[#6e6e73]">{label}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={href}
                      className={`font-medium text-[#1d1d1f] tabular-nums hover:text-sky-700 hover:underline underline-offset-4 transition-colors ${linkFocus}`}
                    >
                      {phone}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom tier: Legal & utility */}
        <div className="pt-6 border-t border-black/[0.08] flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between text-[12px] text-[#6e6e73]">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
            <p>
              © {new Date().getFullYear()} Pemerintah Desa Kadugenep, Kec. Petir, Kab.
              Serang. Hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-3 text-[#424245]">
              <Link
                href="/admin"
                className={`hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
              >
                Portal Administrator
              </Link>
              <span aria-hidden="true" className="text-black/20">
                |
              </span>
              <Link
                href="/invoice"
                title="Invoice Pengadaan Web (Wahyu Utomo)"
                className={`hover:text-[#1d1d1f] hover:underline underline-offset-4 transition-colors ${linkFocus}`}
              >
                Invoice Pengadaan Web
              </Link>
            </div>
          </div>

          <p className="text-[#424245] font-medium">Sepi Ing Pamrih Rame Ing Gawe</p>
        </div>
      </div>
    </footer>
  );
}
