"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/lib/site";
import { ReviewCard } from "./Reviews";

const VISIBLE = 4;
const INTERVAL_MS = 4000;
const total = reviews.length;

// Looping slider like the live site: VISIBLE clones at each end, advance one card per tick
const slides = [...reviews.slice(-VISIBLE), ...reviews, ...reviews.slice(0, VISIBLE)];

export default function ReviewsSlider() {
  const [current, setCurrent] = useState(VISIBLE);
  const [animate, setAnimate] = useState(true);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const active = inView && tabVisible;

  // Hidden (display:none below lg) or offscreen counts as not in view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setAnimate(true);
      setCurrent((c) => c + 1);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [active]);

  // Wrap back to the first real slide. A timeout backs up transitionend, which
  // never fires while hidden or when the transition is cancelled.
  useEffect(() => {
    if (current < total + VISIBLE) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setCurrent(VISIBLE);
    }, 500);
    return () => clearTimeout(id);
  }, [current]);

  function onTransitionEnd(e: React.TransitionEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    if (current >= total + VISIBLE) {
      setAnimate(false);
      setCurrent(VISIBLE);
    }
  }

  return (
    <div ref={wrapRef} className="hidden min-w-0 flex-1 overflow-hidden lg:block">
      <div
        className="flex"
        style={{
          width: `${(slides.length * 100) / VISIBLE}%`,
          transform: `translateX(-${(current * 100) / slides.length}%)`,
          transition: animate ? "transform 0.5s ease" : "none",
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {slides.map((r, i) => {
          const isClone = i < VISIBLE || i >= VISIBLE + total;
          return (
            <div
              key={i}
              aria-hidden={isClone || undefined}
              className="flex shrink-0 flex-col justify-center overflow-hidden border-r border-white/10 px-5 last:border-r-0"
              style={{ width: `${100 / slides.length}%` }}
            >
              <ReviewCard {...r} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
