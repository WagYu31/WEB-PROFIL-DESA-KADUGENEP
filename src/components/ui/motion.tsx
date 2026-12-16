"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { ArticleImage } from "./article-image";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
}

/** Scroll-linked text that glides in from below and fades gently upward on exit. */
export function ScrollText({ children, className }: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 94%", "end 8%"],
  });

  const y = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], reduced ? [0, 0, 0, 0] : [30, 0, 0, -24]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], reduced ? [1, 1, 1, 1] : [0, 1, 1, 0.1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </div>
  );
}

interface RevealLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Default false so display headings animate back in/out on scroll; set true for dense copy. */
  once?: boolean;
}

/** Masked display line reveal (slides vertically out of an overflow-hidden clip). */
export function RevealLine({ children, delay = 0, className, once = false }: RevealLineProps) {
  const reduced = Boolean(useReducedMotion());
  return (
    <span className={cn("block overflow-hidden pb-[0.06em]", className)}>
      <motion.span
        className="block"
        initial={reduced ? false : { y: "105%", opacity: 0.001 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once, amount: 0.25 }}
        transition={{ duration: 0.75, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

/** Calm fade-up for readable body copy, lists, and forms (defaults to once=true so rereading stays steady). */
export function RevealBlock({ children, delay = 0, className, once = true }: RevealBlockProps) {
  const reduced = Boolean(useReducedMotion());
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollImageFrameProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

/** Scroll-linked image container: scales/fades smoothly in & out with scrubbed inner parallax. */
export function ScrollImageFrame({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  priority,
  children,
}: ScrollImageFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], reduced ? [1, 1, 1, 1] : [0.94, 1, 1, 0.95]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.2, 0.82, 1], reduced ? [1, 1, 1, 1] : [0.4, 1, 1, 0.5]);
  const innerY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-7%", "7%"]);
  // Scale stays >= 1.16 at extremes so +/-7% parallax never reveals blank edges.
  const innerScale = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [1.18, 1.08, 1.18]);

  return (
    <motion.div
      ref={ref}
      style={{ scale: frameScale, opacity: frameOpacity }}
      className={cn("relative overflow-hidden bg-slate-100 will-change-transform", className)}
    >
      <motion.div style={{ y: innerY, scale: innerScale }} className="absolute inset-0 will-change-transform">
        <ArticleImage
          src={src}
          alt={alt}
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imgClassName)}
        />
      </motion.div>
      {children}
    </motion.div>
  );
}

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

/** Shared light editorial header for dedicated sub-pages. */
export function PageIntro({ eyebrow, title, description, action }: PageIntroProps) {
  const reduced = Boolean(useReducedMotion());
  return (
    <section className="relative bg-white border-b border-slate-900/[0.08] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(15,23,42,0.03),transparent)]"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-12 md:pt-16 md:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/[0.03] ring-1 ring-slate-900/[0.08] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-700" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0b0f19] text-balance">
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            >
              {title}
            </motion.span>
          </h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
            className="text-[14.5px] sm:text-[16px] leading-[1.68] text-slate-600 max-w-[58ch] text-pretty"
          >
            {description}
          </motion.p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  );
}
