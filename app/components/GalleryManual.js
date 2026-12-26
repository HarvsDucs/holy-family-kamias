"use client";

import { useRef } from "react";
import { galleryPhotos } from "../data";
import GalleryTile from "./GalleryTile";

export default function GalleryManual() {
  const ref = useRef(null);

  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    // Move by exactly one photo (its width plus the 20px gap).
    const step = el.firstElementChild.offsetWidth + 20;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-parchment py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-deep">
              A Glimpse of Our Parish
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
              Parish Gallery
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-navy/90">
              A look at the life of our community — our church, celebrations, and
              ministries. Swipe or press the buttons to see more.
            </p>
          </div>

          <div className="flex w-full gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous photos"
              className="btn btn-navy flex-1 sm:flex-none"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next photos"
              className="btn btn-navy flex-1 sm:flex-none"
            >
              Next
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={ref}
        className="scroller-custom mt-8 flex snap-x snap-mandatory overflow-x-auto px-6 pb-5 sm:px-[max(1.5rem,calc((100vw-72rem)/2))]"
      >
        {galleryPhotos.map((photo, i) => (
          <GalleryTile key={i} photo={photo} className="snap-center" />
        ))}
      </div>
    </section>
  );
}
