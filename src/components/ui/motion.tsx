"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { ArticleImage } from "./article-image";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
}

/** Gentle scroll-linked vertical drift (keeps opacity readable near viewport edges). */
export function ScrollText({ children, className }: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], reduced ? [0, 0, 0, 0] : [22, 0, 0, -18]);
  const opacity = useTransform(scrollYProgress, [0, 0.16, 0.86, 1], reduced ? [1, 1, 1, 1] : [0.45, 1, 1, 0.45]);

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
  /** Default false so display headings slide back in/out on scroll. */
  once?: boolean;
}

/** Masked line reveal; observes the stationary outer clip so translated children always trigger. */
export function RevealLine({ children, delay = 0, className, once = false }: RevealLineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = Boolean(useReducedMotion());
  const inView = useInView(ref, { once, amount: 0.1 });

  return (
    <span ref={ref} className={cn("block overflow-hidden pb-[0.08em]", className)}>
      <motion.span
        className="block"
        initial={reduced ? false : { y: "100%", opacity: 0 }}
        animate={reduced || inView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.68, delay, ease: EASE_EDITORIAL }}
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

/** Calm fade-up for readable body copy, lists, and forms (defaults to once=true). */
export function RevealBlock({ children, delay = 0, className, once = true }: RevealBlockProps) {
  const reduced = Boolean(useReducedMotion());
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.08 }}
      transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }}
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

/** Scroll-linked image container: scales smoothly in & out with scrubbed inner parallax. */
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

  const frameScale = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], reduced ? [1, 1, 1, 1] : [0.95, 1, 1, 0.96]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.16, 0.86, 1], reduced ? [1, 1, 1, 1] : [0.68, 1, 1, 0.72]);
  const innerY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-7%", "7%"]);
  // Scale stays >= 1.16 at extremes so +/-7% parallax never reveals blank edges.
  const innerScale = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [1.18, 1.08, 1.18]);

  return (
    <motion.div
      ref={ref}
      style={{ scale: frameScale, opacity: frameOpacity }}
      className={cn("relative overflow-hidden bg-slate-200/70 will-change-transform", className)}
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

/** Shared warm-editorial header for dedicated sub-pages. */
export function PageIntro({ eyebrow, title, description, action }: PageIntroProps) {
  const reduced = Boolean(useReducedMotion());
  return (
    <section className="relative bg-gradient-to-br from-[#ebe4d5] via-[#f4f0e6] to-[#ddeae6] border-b border-slate-900/[0.1] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(8,27,46,0.06)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(5,150,105,0.15),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 w-[480px] h-[320px] bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.13),transparent_70%)]"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-12 md:pt-16 md:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-950/[0.06] ring-1 ring-emerald-900/15 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-900">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#081b2e] text-balance">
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
