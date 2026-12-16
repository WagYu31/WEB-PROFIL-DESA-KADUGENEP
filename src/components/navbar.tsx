"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, GearSix, List, SignOut, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useVillageStore } from "@/lib/data-store";
import { EASE_EDITORIAL } from "@/components/ui/motion";

const NAV_LINKS = [
  { href: "/", label: "Beranda", match: (p: string) => p === "/" },
  { href: "/profil", label: "Profil", match: (p: string) => p.startsWith("/profil") },
  { href: "/potensi", label: "Potensi", match: (p: string) => p.startsWith("/potensi") },
  {
    href: "/berita",
    label: "Berita",
    match: (p: string) => p.startsWith("/berita") || p.startsWith("/w/"),
  },
  { href: "/apbdes", label: "APBDes", match: (p: string) => p.startsWith("/apbdes") },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname() || "/";
  const { isAdminLoggedIn, logoutAdmin } = useVillageStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 md:h-20 transition-colors duration-300",
          isScrolled
            ? "bg-white/84 backdrop-blur-xl border-b border-slate-900/[0.08] shadow-[0_8px_28px_-18px_rgba(15,23,42,0.16)]"
            : "bg-white/96 backdrop-blur-md border-b border-slate-900/[0.06]"
        )}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Official crest & brand */}
          <Link
            href="/"
            className={`flex items-center gap-3 group shrink-0 rounded-lg ${focusRing}`}
          >
            <div className="relative w-8 h-10 md:w-9 md:h-11 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]">
              <Image
                src="/images/logo-serang.png"
                alt="Lambang Kabupaten Serang"
                fill
                priority
                sizes="36px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-semibold text-[15px] md:text-[16px] tracking-[-0.02em] text-[#0b0f19]">
                Desa Kadugenep
              </span>
              <span className="block text-[11px] text-slate-500 mt-0.5">
                Petir · Kab. Serang
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = link.match(pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors duration-200",
                    focusRing,
                    isActive ? "text-[#0b0f19]" : "text-slate-600 hover:text-[#0b0f19]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 rounded-full bg-slate-950/[0.055] ring-1 ring-slate-900/[0.06]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {isAdminLoggedIn ? (
              <div className="inline-flex items-center rounded-full bg-[#f4f5f7] ring-1 ring-slate-900/[0.08] p-1 gap-0.5">
                <Link
                  href="/admin"
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12.5px] font-medium text-[#0b0f19] hover:bg-white transition-colors ${focusRing}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  Admin
                </Link>
                <button
                  type="button"
                  onClick={() => logoutAdmin()}
                  title="Keluar dari sesi administrator"
                  aria-label="Keluar dari sesi administrator"
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-slate-600 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer ${focusRing}`}
                >
                  <SignOut size={14} weight="light" />
                </button>
              </div>
            ) : (
              <Link
                href="/admin"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[13px] font-medium text-slate-600 hover:text-[#0b0f19] transition-colors ${focusRing}`}
              >
                <GearSix size={15} weight="light" aria-hidden="true" />
                <span>Admin</span>
              </Link>
            )}

            <Link
              href="/layanan"
              className={`group inline-flex items-center gap-2 rounded-full bg-[#0b0f19] hover:bg-slate-800 active:scale-[0.98] text-white pl-4 pr-1.5 py-1.5 text-[13px] font-medium shadow-[0_8px_20px_-10px_rgba(11,15,25,0.45)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${focusRing}`}
            >
              <span>Layanan</span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/12 text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={13} weight="light" />
              </span>
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isOpen}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f4f5f7] text-[#0b0f19] ring-1 ring-slate-900/[0.08] cursor-pointer active:scale-95 transition-transform ${focusRing}`}
          >
            {isOpen ? <X size={19} weight="light" /> : <List size={19} weight="light" />}
          </button>
        </div>
      </header>

      {/* Mobile navigation sheet */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-slate-950/35 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed top-[72px] right-4 left-4 rounded-[1.75rem] bg-white/98 backdrop-blur-2xl ring-1 ring-slate-900/[0.08] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.28)] p-5 space-y-4 max-h-[calc(100svh-96px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = link.match(pathname);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors",
                      isActive
                        ? "bg-[#f4f5f7] text-[#0b0f19]"
                        : "text-slate-600 hover:bg-[#f7f8fa] hover:text-[#0b0f19]"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-700" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/layanan"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors",
                  pathname.startsWith("/layanan")
                    ? "bg-[#f4f5f7] text-[#0b0f19]"
                    : "text-slate-600 hover:bg-[#f7f8fa] hover:text-[#0b0f19]"
                )}
              >
                <span>Layanan & Aspirasi</span>
                <ArrowUpRight size={16} weight="light" className="text-slate-400" />
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-900/[0.08] grid grid-cols-2 gap-2.5">
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#f4f5f7] ring-1 ring-slate-900/[0.08] text-[13px] font-medium text-[#0b0f19]"
              >
                <GearSix size={15} weight="light" />
                <span>{isAdminLoggedIn ? "Dashboard" : "Admin"}</span>
              </Link>

              {isAdminLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    logoutAdmin();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-rose-50 ring-1 ring-rose-200 text-rose-700 text-[13px] font-medium cursor-pointer"
                >
                  <SignOut size={15} weight="light" />
                  <span>Keluar</span>
                </button>
              ) : (
                <Link
                  href="/layanan"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#0b0f19] text-white text-[13px] font-medium"
                >
                  <span>Ajukan Surat</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
