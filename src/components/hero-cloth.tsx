"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/editorial-content";
import type { ClothScene } from "./hero-cloth-scene";

/**
 * Wraps the still cloth image. Once the page has loaded, a 3D version fades in
 * over it. The image stays for reduced motion, data saving, no WebGL, or a
 * device that cannot keep up.
 */
export function HeroCloth({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const scene = useRef<ClothScene | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const { connection } = navigator as Navigator & {
        connection?: { saveData?: boolean };
      };
      setAllowed(!motion.matches && !connection?.saveData);
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    let cancelled = false;
    let timer = 0;
    const stop = () => {
      scene.current?.dispose();
      scene.current = null;
      setStarted(false);
      setPaused(false);
    };
    const begin = async () => {
      try {
        const { startClothScene } = await import("./hero-cloth-scene");
        if (cancelled || !canvas.current || !frame.current) return;
        scene.current = startClothScene({
          canvas: canvas.current,
          frame: frame.current,
          // Late arrivals join the finished cloth rather than restart it.
          intro: performance.now() < 5000 && window.scrollY < 200,
          onReady: () => setStarted(true),
          onGiveUp: () => setAllowed(false),
        });
      } catch {
        if (!cancelled) setAllowed(false);
      }
    };
    // After load, so the scene never competes with the first paint.
    const queue = () => {
      timer = window.setTimeout(begin, 150);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", queue);
      stop();
    };
  }, [allowed]);

  const toggle = () => {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  };
  // Goes false in the same render that removes the canvas.
  const live = allowed && started;
  const label =
    locale === "ja"
      ? paused
        ? "布の動きを再生"
        : "布の動きを止める"
      : paused
        ? "Play the cloth animation"
        : "Pause the cloth animation";

  return (
    <div ref={frame} className="hero-cloth" data-live={live || undefined}>
      {children}
      {allowed ? <canvas ref={canvas} aria-hidden="true" /> : null}
      {live ? (
        <button
          type="button"
          className="motion-toggle"
          onClick={toggle}
          aria-label={label}
          title={label}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            {paused ? (
              <path d="M4.5 2.5v11l9-5.5z" fill="currentColor" />
            ) : (
              <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
            )}
          </svg>
        </button>
      ) : null}
    </div>
  );
}
