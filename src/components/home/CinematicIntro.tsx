"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { SEQUENCE_FRAMES } from "@/lib/site-config";

export function CinematicIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const welcomeOverlayRef = useRef<HTMLDivElement>(null);
  const welcomeInnerRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const skipWrapperRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const frameCounterRef = useRef<HTMLSpanElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(SEQUENCE_FRAMES.length).fill(null)
  );
  const targetProgressRef = useRef<number>(0);
  const easedProgressRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);
  const canvasReadyRef = useRef<boolean>(false);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Draw a single razor-sharp frame without alpha-blending (prevents ghosting / motion blur)
  const drawCrispFrame = (frameIndex: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const total = SEQUENCE_FRAMES.length;
    const clamped = Math.max(0, Math.min(total - 1, frameIndex));
    if (!force && clamped === lastDrawnFrameRef.current) return;

    const findNearestLoaded = (startIdx: number): HTMLImageElement | null => {
      for (let offset = 0; offset < total; offset++) {
        const down = startIdx - offset;
        if (down >= 0 && imagesRef.current[down]?.complete) {
          return imagesRef.current[down];
        }
        const up = startIdx + offset;
        if (up < total && imagesRef.current[up]?.complete) {
          return imagesRef.current[up];
        }
      }
      return null;
    };

    const img =
      imagesRef.current[clamped]?.complete
        ? imagesRef.current[clamped]
        : findNearestLoaded(clamped);

    if (!img || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;

    // On narrow portrait mobile viewports, keep the central architectural doorway well-framed
    const isPortrait = cw < ch;
    const focalX = isPortrait ? 0.52 : 0.5;
    const dx = (cw - dw) * focalX;
    const dy = (ch - dh) * 0.5;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.globalAlpha = 1;
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnFrameRef.current = clamped;
  };

  // Preload sequence frames in batches so playback stays crisp and memory-light
  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;

    const loadFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || index >= SEQUENCE_FRAMES.length) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = SEQUENCE_FRAMES[index];
        img.onload = async () => {
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Ignore decode errors
          }
          if (!cancelled) {
            imagesRef.current[index] = img;
            if (index === 0 && !canvasReadyRef.current) {
              canvasReadyRef.current = true;
              drawCrispFrame(0, true);
              if (posterRef.current) {
                posterRef.current.style.opacity = "0";
              }
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const preload = async () => {
      await Promise.all([loadFrame(0), loadFrame(1), loadFrame(2)]);
      for (let i = 3; i < SEQUENCE_FRAMES.length; i += 3) {
        if (cancelled) break;
        await Promise.all([loadFrame(i), loadFrame(i + 1), loadFrame(i + 2)]);
      }
    };

    preload();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  // Size canvas cleanly to container
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        drawCrispFrame(
          lastDrawnFrameRef.current < 0 ? 0 : lastDrawnFrameRef.current,
          true
        );
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [reducedMotion]);

  // Smooth RAF inertial scroll progression with zero React re-renders
  useEffect(() => {
    if (reducedMotion) return;
    let running = true;

    const updateTargetFromScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const headerHeight = window.innerWidth < 640 ? 64 : 80;
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(
        1,
        container.offsetHeight - window.innerHeight + headerHeight
      );
      const scrolled = Math.max(0, -rect.top + headerHeight);
      targetProgressRef.current = Math.max(0, Math.min(1, scrolled / scrollable));
    };

    const applyDomState = (t: number) => {
      const total = SEQUENCE_FRAMES.length;
      const frameT = Math.max(0, Math.min(1, t / 0.76));
      const frameIdx = Math.min(
        total - 1,
        Math.max(0, Math.round(frameT * (total - 1)))
      );

      drawCrispFrame(frameIdx);

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(t * 100).toFixed(2)}%`;
      }

      if (frameCounterRef.current) {
        frameCounterRef.current.textContent = `${String(frameIdx + 1).padStart(
          2,
          "0"
        )} / ${total}`;
      }

      if (scrollCueRef.current) {
        const cueOpacity = Math.max(0, 1 - t * 4.5);
        scrollCueRef.current.style.opacity = String(cueOpacity);
        scrollCueRef.current.style.transform = `translate3d(-50%, ${
          t * 18
        }px, 0)`;
      }

      const welcomeFactor = Math.max(0, Math.min(1, (t - 0.72) / 0.2));

      if (welcomeOverlayRef.current) {
        welcomeOverlayRef.current.style.opacity = String(welcomeFactor);
        welcomeOverlayRef.current.style.pointerEvents =
          welcomeFactor > 0.35 ? "auto" : "none";
      }

      if (welcomeInnerRef.current) {
        const offsetY = (1 - welcomeFactor) * 18;
        welcomeInnerRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(
          2
        )}px, 0)`;
      }

      if (skipWrapperRef.current) {
        const skipOpacity = Math.max(0, 1 - welcomeFactor * 2);
        skipWrapperRef.current.style.opacity = String(skipOpacity);
        skipWrapperRef.current.style.pointerEvents =
          skipOpacity > 0.1 ? "auto" : "none";
      }
    };

    const tick = () => {
      if (!running) return;
      const diff = targetProgressRef.current - easedProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        easedProgressRef.current += diff * 0.18;
        applyDomState(easedProgressRef.current);
      } else if (easedProgressRef.current !== targetProgressRef.current) {
        easedProgressRef.current = targetProgressRef.current;
        applyDomState(easedProgressRef.current);
      }
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    updateTargetFromScroll();
    easedProgressRef.current = targetProgressRef.current;
    applyDomState(easedProgressRef.current);
    rafIdRef.current = window.requestAnimationFrame(tick);

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    return () => {
      running = false;
      window.removeEventListener("scroll", updateTargetFromScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [reducedMotion]);

  const skipIntro = () => {
    const heroEl = document.getElementById("homepage-hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  if (reducedMotion) {
    return (
      <section
        aria-label="YPR GROUPS Introduction"
        className="relative h-[calc(100svh-4rem)] sm:h-[calc(100svh-5rem)] min-h-[480px] w-full overflow-hidden bg-[#171717]"
      >
        <img
          src={SEQUENCE_FRAMES[SEQUENCE_FRAMES.length - 1]}
          alt="YPR GROUPS architectural entrance"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[#171717]/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 sm:px-6 text-center text-[#FFFFFF]">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.34em] text-[#F5F2EC]/85 mb-3 sm:mb-4">
            Construction &bull; Temples &bull; Infrastructure
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-7xl font-medium tracking-[0.06em] uppercase leading-[1.1]">
            WELCOME TO YPR GROUPS
          </h2>
          <div className="mt-5 sm:mt-6 h-px w-20 sm:w-24 bg-[#806448]" />
          <button
            type="button"
            onClick={skipIntro}
            className="mt-7 sm:mt-8 inline-flex items-center gap-2 border border-[#FFFFFF]/40 bg-[#4B3828]/90 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors cursor-pointer"
          >
            Enter Corporate Site <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="YPR GROUPS Cinematic Introduction"
      className="relative h-[180vh] sm:h-[225vh] lg:h-[250vh] w-full bg-[#171717]"
    >
      <div className="sticky top-16 sm:top-20 h-[calc(100svh-4rem)] sm:h-[calc(100svh-5rem)] w-full overflow-hidden bg-[#171717]">
        {/* Instant SSR LCP Poster (Frame 1) */}
        <img
          ref={posterRef}
          src={SEQUENCE_FRAMES[0]}
          alt="YPR GROUPS architectural residential entrance showcase"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none transition-opacity duration-200"
        />

        {/* Razor-sharp single-frame Canvas Sequence */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full block"
        />

        {/* Subtle bottom readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#171717]/60 via-transparent to-[#171717]/20"
        />

        {/* Top-Right Skip Control + Frame Indicator */}
        <div
          ref={skipWrapperRef}
          className="absolute top-4 right-4 sm:top-7 sm:right-8 z-20 flex items-center gap-3 sm:gap-4 transition-opacity duration-200"
        >
          <span
            ref={frameCounterRef}
            className="hidden sm:inline-block text-[11px] font-mono tracking-[0.2em] text-[#F5F2EC]/80"
          >
            01 / {SEQUENCE_FRAMES.length}
          </span>
          <button
            type="button"
            onClick={skipIntro}
            className="border border-[#FFFFFF]/35 bg-[#171717]/70 px-3.5 py-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#4B3828] hover:border-[#4B3828] transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </div>

        {/* Initial Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="absolute bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-center pointer-events-none"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FFFFFF]/95 whitespace-nowrap">
            Scroll to Enter
          </span>
          <div className="h-7 sm:h-8 w-px bg-[#FFFFFF]/60" />
        </div>

        {/* Minimal Horizontal Progress Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFFFFF]/15 z-20"
        >
          <div
            ref={progressBarRef}
            style={{ width: "0%" }}
            className="h-full bg-[#806448]"
          />
        </div>

        {/* Welcome Screen Overlay at Final Frame */}
        <div
          ref={welcomeOverlayRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#171717]/66 px-5 sm:px-8 text-center text-[#FFFFFF]"
        >
          <div
            ref={welcomeInnerRef}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.34em] text-[#F5F2EC]/85 mb-3 sm:mb-4">
              Built on Integrity &bull; Craftsmanship &bull; Trust
            </p>
            <h2 className="font-serif text-[2rem] sm:text-5xl lg:text-7xl font-medium tracking-[0.05em] sm:tracking-[0.06em] uppercase leading-[1.1]">
              WELCOME TO YPR GROUPS
            </h2>
            <div className="mt-4 sm:mt-6 h-px w-20 sm:w-24 bg-[#806448]" />
            <p className="mt-4 sm:mt-6 max-w-md sm:max-w-xl text-xs sm:text-base text-[#F5F2EC]/88 leading-relaxed">
              Multi-service construction, traditional temple architecture, stone
              sculptures, architectural design, real estate, earthmoving,
              finance, and event hospitality.
            </p>
            <button
              type="button"
              onClick={skipIntro}
              className="mt-6 sm:mt-8 inline-flex items-center gap-2.5 border border-[#FFFFFF]/40 bg-[#4B3828]/90 px-6 sm:px-7 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] hover:border-[#806448] transition-colors cursor-pointer"
            >
              <span>Explore YPR GROUPS</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
