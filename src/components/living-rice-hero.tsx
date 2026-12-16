"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

interface LivingRiceHeroProps {
  imageSrc?: string;
  /** Optional real video loop (e.g. "/videos/sawah-kadugenep.mp4") replacing the WebGL shader. */
  videoSrc?: string;
}

const IMAGE_WIDTH = 1376;
const IMAGE_HEIGHT = 768;
const SCENE_DURATION_MS = 5500;
const EASE = [0.22, 1, 0.36, 1] as const;

const VIDEOTRON_SCENES = [
  {
    index: "01",
    title: "120 Ha Sawah Irigasi",
    subtitle: "Hamparan pertanian hijau penopang pangan Kecamatan Petir.",
  },
  {
    index: "02",
    title: "340+ Unit Mesin Konveksi",
    subtitle: "Sentra kerajinan tas mandiri terbesar di Provinsi Banten.",
  },
  {
    index: "03",
    title: "Layanan Mandiri 24 Jam",
    subtitle: "Pengajuan SKU, SKCK, dan domisili langsung dari ponsel warga.",
  },
];

const HERO_METRICS = [
  { value: "120 Ha", label: "Sawah irigasi aktif" },
  { value: "340+", label: "Unit mesin konveksi" },
  { value: "24 Jam", label: "Layanan surat daring" },
];

const QUICK_LINKS = [
  { label: "SKU", href: "/layanan" },
  { label: "SKCK", href: "/layanan" },
  { label: "APBDes 2026", href: "/apbdes" },
];

const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Tuned to public/images/hero-kadugenep.jpg (sun top-left, mist center, paddies lower, canal right).
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_img;
uniform vec2 u_mouse;
uniform float u_time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}

float invStep(float a, float b, float x) {
  return 1.0 - smoothstep(a, b, x);
}

float keepout(vec2 p, vec2 c, vec2 r) {
  vec2 d = (p - c) / r;
  return smoothstep(0.6, 1.3, dot(d, d));
}

vec2 coverUv(vec2 uv) {
  float screenAspect = u_res.x / max(u_res.y, 1.0);
  float imgAspect = u_img.x / max(u_img.y, 1.0);
  vec2 scale = vec2(1.0);
  if (screenAspect > imgAspect) {
    scale.y = imgAspect / screenAspect;
  } else {
    scale.x = screenAspect / imgAspect;
  }
  return uv * scale + (1.0 - scale) * vec2(0.46, 0.54);
}

void main() {
  float t = u_time;
  // Slow videotron Ken Burns camera drift + gentle pointer parallax (t=0 matches fallback scale-[1.055])
  float zoom = 1.055 + 0.028 * sin(t * 0.14);
  vec2 drift = vec2(0.011 * sin(t * 0.11), 0.006 * sin(t * 0.09)) + u_mouse * 0.007;
  vec2 uv = coverUv((v_uv - 0.5) / zoom + 0.5) + drift;
  uv = clamp(uv, vec2(0.002), vec2(0.998));

  vec3 base = texture2D(u_tex, uv).rgb;
  float luma = dot(base, vec3(0.299, 0.587, 0.114));

  // Irrigation canal curve (lower-right)
  float ct = clamp((uv.y - 0.52) / 0.48, 0.0, 1.0);
  float canalX = 0.77 + 0.055 * sin(ct * 3.1) - 0.13 * ct * ct;
  float canalW = mix(0.032, 0.115, ct);
  float canalGeo = smoothstep(0.51, 0.57, uv.y) * invStep(canalW * 0.32, canalW, abs(uv.x - canalX));
  float waterColor = smoothstep(0.26, 0.44, luma)
    * invStep(0.005, 0.055, base.g - max(base.r, base.b))
    * smoothstep(0.60, 0.78, base.b / max(base.r, 0.001));
  float waterMask = canalGeo * waterColor;

  // Exclude farmer silhouette and solid structures from wind warp
  float solidKeepout =
    keepout(uv, vec2(0.328, 0.715), vec2(0.044, 0.092)) *
    keepout(uv, vec2(0.675, 0.485), vec2(0.058, 0.068)) *
    keepout(uv, vec2(0.845, 0.440), vec2(0.145, 0.078)) *
    keepout(uv, vec2(0.120, 0.390), vec2(0.088, 0.058));

  // Rice paddy mask (catches both shaded emerald and sunlit golden-green leaves)
  float paddyColor = smoothstep(0.015, 0.11, base.g - base.b) * smoothstep(0.05, 0.16, luma);
  float paddyMask = smoothstep(0.39, 0.52, uv.y) * paddyColor * (1.0 - waterMask) * solidKeepout;
  float depth = mix(0.38, 1.0, smoothstep(0.42, 0.96, uv.y));

  // Palm crowns gentle breeze sway
  float darkFoliage = invStep(0.22, 0.46, luma);
  float palmLeft = smoothstep(0.16, 0.22, uv.x) * invStep(0.36, 0.43, uv.x)
    * invStep(0.24, 0.41, uv.y) * smoothstep(0.17, 0.23, uv.y);
  float palmRight = smoothstep(0.55, 0.62, uv.x) * invStep(0.76, 0.84, uv.x)
    * invStep(0.22, 0.39, uv.y) * smoothstep(0.14, 0.20, uv.y);
  float palmMask = clamp(palmLeft + palmRight, 0.0, 1.0) * darkFoliage;

  // Rolling diagonal wind waves across the rice terraces
  float windNoise = noise(vec2(uv.x * 4.2 - t * 0.38, uv.y * 3.8 + t * 0.12));
  float gust = sin(uv.x * 13.5 - uv.y * 6.2 - t * 1.48 + windNoise * 2.1);
  float ripple = sin(uv.x * 29.0 + uv.y * 10.5 - t * 2.35);
  float fine = sin(uv.x * 74.0 - uv.y * 19.0 - t * 3.25);

  vec2 disp = vec2(0.0);
  disp.x += (gust * 0.0038 + ripple * 0.0017 + fine * 0.0007) * paddyMask * depth;
  disp.y += (gust * 0.0011 + ripple * 0.0005) * paddyMask * depth;

  // Water flow & shimmer
  float wWave = sin(uv.y * 165.0 - t * 2.9 + uv.x * 28.0) + 0.5 * cos(uv.y * 92.0 - t * 1.9 - uv.x * 42.0);
  disp.x += wWave * 0.0018 * waterMask;
  disp.y += cos(uv.y * 84.0 - t * 2.1) * 0.0006 * waterMask;

  // Palm crown sway anchored near lower trunk
  disp.x += sin(t * 0.9 + uv.x * 9.0) * 0.0018 * palmMask;

  vec3 col = texture2D(u_tex, clamp(uv + disp, vec2(0.002), vec2(0.998))).rgb;

  // Sunlit sheen wave riding each wind gust crest across the paddies
  float sheen = smoothstep(0.05, 0.95, gust) * paddyMask * depth;
  float trough = smoothstep(0.05, 0.95, -gust) * paddyMask * depth;
  col += vec3(0.068, 0.062, 0.024) * sheen;
  col *= 1.0 - 0.055 * trough;

  // Subtle sunlit specular sparkle on the irrigation canal
  float glint = pow(max(0.0001, sin(uv.y * 190.0 - t * 3.4) * cos(uv.x * 120.0 + t * 1.6)), 6.0);
  col += vec3(0.24, 0.21, 0.14) * glint * waterMask;

  // Drifting golden morning mist in the valley
  float mistBand = invStep(0.38, 0.52, uv.y) * smoothstep(0.21, 0.34, uv.y)
    * smoothstep(0.06, 0.30, uv.x) * invStep(0.64, 0.94, uv.x);
  float mist = fbm(vec2(uv.x * 4.5 - t * 0.032, uv.y * 6.5)) * 0.65
    + fbm(vec2(uv.x * 7.5 - t * 0.018, uv.y * 9.0 + 4.2)) * 0.35;
  col = mix(col, vec3(1.0, 0.94, 0.82), smoothstep(0.32, 0.85, mist) * mistBand * 0.28);

  // Volumetric sunbeams (god rays) from upper-left sunrise
  vec2 sunPos = vec2(0.225, 0.195);
  vec2 toSun = uv - sunPos;
  vec2 toSunAspect = vec2(toSun.x * (u_img.x / u_img.y), toSun.y);
  float dist = length(toSunAspect);
  float ang = atan(toSun.y, toSun.x + 0.0001);
  float rayCone = smoothstep(0.02, 0.32, ang) * invStep(0.92, 1.42, ang);
  float rayPattern = 0.5 + 0.5 * sin(ang * 20.0 + t * 0.24) * sin(ang * 33.0 - t * 0.16);
  float rays = pow(max(0.0001, rayPattern), 2.2) * rayCone * invStep(0.04, 0.95, dist);
  float sunHalo = exp(-dist * 5.8) * (0.14 + 0.04 * sin(t * 0.65));
  col += vec3(1.0, 0.86, 0.58) * (rays * 0.17 + sunHalo);

  // Delicate floating golden pollen / morning-dew motes
  float aspect = u_res.x / max(u_res.y, 1.0);
  float motes = 0.0;
  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float sx = hash(vec2(fi * 3.17, 1.91));
    float sy = hash(vec2(fi * 7.43, 5.13));
    float spd = 0.012 + 0.016 * hash(vec2(fi, 9.7));
    vec2 mp = vec2(
      fract(sx + t * spd + 0.02 * sin(t * 0.7 + fi)),
      fract(sy - t * spd * 0.55)
    );
    vec2 diff = (v_uv - mp) * vec2(aspect, 1.0);
    float r = 0.0028 + 0.0026 * hash(vec2(fi, 2.3));
    float glow = exp(-dot(diff, diff) / (r * r));
    float twinkle = 0.35 + 0.65 * (0.5 + 0.5 * sin(t * (1.4 + mod(fi, 4.0) * 0.45) + fi * 2.1));
    motes += glow * twinkle;
  }
  col += vec3(1.0, 0.91, 0.66) * motes * 0.32 * smoothstep(0.0, 0.35, 1.0 - abs(v_uv.y - 0.55));

  // Subtle calibrated videotron warmth & rich shadow contrast
  col = clamp((col - 0.5) * 1.06 + 0.5, 0.0, 1.0);
  col *= vec3(1.02, 1.0, 0.97);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LivingRiceHero({
  imageSrc = "/images/hero-kadugenep.jpg",
  videoSrc,
}: LivingRiceHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isReduced = Boolean(useReducedMotion());

  const [webglReady, setWebglReady] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], isReduced ? [0, 0] : [0, 72]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], isReduced ? [1, 1] : [1, 1.07]);
  const copyY = useTransform(scrollYProgress, [0, 1], isReduced ? [0, 0] : [0, -48]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], isReduced ? [1, 1] : [1, 0.12]);

  // Rotate videotron showcase caption while hero is visible (resets on manual tab click)
  useEffect(() => {
    if (isReduced) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setSceneIndex((prev) => (prev + 1) % VIDEOTRON_SCENES.length);
      }
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [isReduced, sceneIndex]);

  // WebGL living rice-field shader (skipped when videoSrc is set or reduced motion is active)
  useEffect(() => {
    if (videoSrc || isReduced) return;
    const canvas = canvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uImg = gl.getUniformLocation(program, "u_img");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uTime = gl.getUniformLocation(program, "u_time");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let inView = true;
    let texLoaded = false;
    let rafId = 0;
    let imgW = IMAGE_WIDTH;
    let imgH = IMAGE_HEIGHT;
    const startMs = performance.now();
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const render = (now: number) => {
      if (disposed || !inView || document.hidden || !texLoaded) {
        rafId = 0;
        return;
      }
      mouse.x += (targetMouse.x - mouse.x) * 0.04;
      mouse.y += (targetMouse.y - mouse.y) * 0.04;

      gl.useProgram(program);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uImg, imgW, imgH);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, (now - startMs) * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(render);
    };

    const kick = () => {
      if (!rafId && !disposed && inView && !document.hidden && texLoaded) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || IMAGE_WIDTH;
      imgH = img.naturalHeight || IMAGE_HEIGHT;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texLoaded = true;
      resize();
      render(performance.now());
      setWebglReady(true);
    };
    img.src = imageSrc;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * -2;
      targetMouse.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * -2;
    };
    const onPointerLeave = () => {
      targetMouse.x = 0;
      targetMouse.y = 0;
    };
    const onVisibility = () => {
      if (!document.hidden) kick();
    };
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) kick();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [imageSrc, videoSrc, isReduced]);

  const activeScene = VIDEOTRON_SCENES[sceneIndex];

  return (
    <section
      ref={heroRef}
      aria-label="Beranda Pemerintah Desa Kadugenep"
      className="relative w-full min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] max-h-[960px] flex flex-col justify-between overflow-hidden bg-[#061528] text-white"
    >
      {/* Living widescreen backdrop with scroll parallax */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={imageSrc}
          alt="Panorama persawahan Desa Kadugenep saat matahari terbit"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[46%_54%] scale-[1.055]"
        />

        {videoSrc && !isReduced ? (
          <video
            src={videoSrc}
            poster={imageSrc}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover object-[46%_54%]"
          />
        ) : (
          !isReduced && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
                webglReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )
        )}
      </motion.div>

      {/* Directional cinematic scrims: legible left copy, luminous living paddies on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(96deg,rgba(4,12,24,0.84)_0%,rgba(4,12,24,0.60)_38%,rgba(4,12,24,0.18)_68%,rgba(4,12,24,0.06)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,12,24,0.34)_0%,transparent_22%,transparent_54%,rgba(6,21,40,0.88)_90%,rgba(6,21,40,1)_100%)]"
      />

      {/* Top videotron status strip */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.11] backdrop-blur-md ring-1 ring-white/[0.2] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-white/95">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" aria-hidden="true" />
          Desa Kadugenep · Petir, Serang
        </span>

        <span className="hidden sm:inline-flex items-center gap-2.5 text-[11px] font-mono tracking-[0.12em] uppercase text-white/80 tabular-nums">
          <span>6°14&apos;22&quot;S 106°11&apos;06&quot;E</span>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <span>08:00–16:00 WIB</span>
        </span>
      </div>

      {/* Main editorial headline with masked entrance & scroll-exit */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16"
      >
        <div className="max-w-2xl space-y-6">
          <div className="space-y-4">
            <h1 className="text-[clamp(2.45rem,5.6vw,4.75rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={isReduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, ease: EASE }}
                >
                  Pelayanan Cepat,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1 text-amber-100">
                <motion.span
                  className="block"
                  initial={isReduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                >
                  Desa Seribu Mesin.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={isReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
              className="text-[15px] sm:text-[18px] font-normal text-white/85 tracking-[-0.01em]"
            >
              Gemah Ripah Loh Jinawi · Sentra Kerajinan Tas Nasional
            </motion.p>
          </div>

          <motion.p
            initial={isReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
            className="text-[13.5px] sm:text-[15px] leading-[1.68] text-white/78 max-w-[48ch] text-pretty"
          >
            Portal resmi Pemerintah Desa Kadugenep, Kecamatan Petir, Kabupaten Serang.
            Layanan administrasi mandiri warga, transparansi APBDes, serta geliat ratusan
            pengrajin tas konveksi lokal.
          </motion.p>

          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: EASE }}
            className="pt-1 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/layanan"
              className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-amber-50 active:scale-[0.98] text-[#061528] pl-5 pr-1.5 py-1.5 text-[13.5px] font-semibold shadow-[0_16px_36px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Pelayanan Surat Mandiri</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#061528] text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight size={15} weight="light" />
              </span>
            </Link>

            <Link
              href="/potensi"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.11] hover:bg-white/[0.2] active:scale-[0.98] backdrop-blur-md text-white ring-1 ring-white/25 px-5 py-2.5 text-[13.5px] font-medium transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Potensi Sentra Mesin
            </Link>
          </motion.div>

          <motion.div
            initial={isReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-white/75 pt-1"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/55">
              Akses cepat
            </span>
            {QUICK_LINKS.map((item, i) => (
              <React.Fragment key={item.label}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                )}
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="text-white/85 hover:text-white hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    {item.label}
                  </a>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom videotron telemetry rail */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-7 sm:pb-9">
        <div className="pt-5 border-t border-white/[0.18] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <dl className="grid grid-cols-3 gap-4 sm:gap-12">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[11px] sm:text-[12px] text-white/65">{metric.label}</dt>
                <dd className="text-[18px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white tabular-nums mt-0.5">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Interactive chapter reel */}
          <div className="hidden lg:block w-[320px] shrink-0">
            <div className="min-h-[48px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScene.index}
                  initial={isReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={isReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <p className="text-[12.5px] font-medium text-white flex items-center gap-2">
                    <span className="font-mono text-[11px] text-amber-200 tabular-nums">
                      {activeScene.index}
                    </span>
                    <span>{activeScene.title}</span>
                  </p>
                  <p className="text-[11.5px] text-white/65 leading-snug mt-0.5">
                    {activeScene.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2" role="tablist" aria-label="Sorotan desa">
              {VIDEOTRON_SCENES.map((scene, idx) => {
                const isActive = idx === sceneIndex;
                return (
                  <button
                    key={scene.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={scene.title}
                    onClick={() => setSceneIndex(idx)}
                    className="group w-full py-2 -my-2 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className="block h-[2px] w-full overflow-hidden rounded-full bg-white/25 group-hover:bg-white/40 transition-colors">
                      {isActive && (
                        <motion.span
                          key={`${scene.index}-${sceneIndex}`}
                          initial={{ scaleX: isReduced ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isReduced ? 0 : SCENE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="block h-full w-full origin-left bg-amber-200"
                        />
                      )}
                      {idx < sceneIndex && <span className="block h-full w-full bg-white/65" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
