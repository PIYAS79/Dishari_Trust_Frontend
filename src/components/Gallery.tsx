"use client";

import { useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
};

type Category = {
  name: string;
  cover: string;
  images: GalleryImage[];
};

const CATEGORIES: Category[] = [
  {
    name: "Residential Life",
    cover: "https://picsum.photos/seed/residential-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/residential-1/1200/800", alt: "Residential life 1" },
      { src: "https://picsum.photos/seed/residential-2/1200/800", alt: "Residential life 2" },
      { src: "https://picsum.photos/seed/residential-3/1200/800", alt: "Residential life 3" },
      { src: "https://picsum.photos/seed/residential-4/1200/800", alt: "Residential life 4" },
    ],
  },
  {
    name: "Medical & Therapy",
    cover: "https://picsum.photos/seed/medical-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/medical-1/1200/800", alt: "Medical and therapy 1" },
      { src: "https://picsum.photos/seed/medical-2/1200/800", alt: "Medical and therapy 2" },
      { src: "https://picsum.photos/seed/medical-3/1200/800", alt: "Medical and therapy 3" },
      { src: "https://picsum.photos/seed/medical-4/1200/800", alt: "Medical and therapy 4" },
    ],
  },
  {
    name: "Vocational Training",
    cover: "https://picsum.photos/seed/vocational-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/vocational-1/1200/800", alt: "Vocational training 1" },
      { src: "https://picsum.photos/seed/vocational-2/1200/800", alt: "Vocational training 2" },
      { src: "https://picsum.photos/seed/vocational-3/1200/800", alt: "Vocational training 3" },
      { src: "https://picsum.photos/seed/vocational-4/1200/800", alt: "Vocational training 4" },
    ],
  },
  {
    name: "Day Care",
    cover: "https://picsum.photos/seed/daycare-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/daycare-1/1200/800", alt: "Day care 1" },
      { src: "https://picsum.photos/seed/daycare-2/1200/800", alt: "Day care 2" },
      { src: "https://picsum.photos/seed/daycare-3/1200/800", alt: "Day care 3" },
      { src: "https://picsum.photos/seed/daycare-4/1200/800", alt: "Day care 4" },
    ],
  },
  {
    name: "Facilities",
    cover: "https://picsum.photos/seed/facilities-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/facilities-1/1200/800", alt: "Facilities 1" },
      { src: "https://picsum.photos/seed/facilities-2/1200/800", alt: "Facilities 2" },
      { src: "https://picsum.photos/seed/facilities-3/1200/800", alt: "Facilities 3" },
      { src: "https://picsum.photos/seed/facilities-4/1200/800", alt: "Facilities 4" },
    ],
  },
  {
    name: "Community Events",
    cover: "https://picsum.photos/seed/community-cover/800/600",
    images: [
      { src: "https://picsum.photos/seed/community-1/1200/800", alt: "Community events 1" },
      { src: "https://picsum.photos/seed/community-2/1200/800", alt: "Community events 2" },
      { src: "https://picsum.photos/seed/community-3/1200/800", alt: "Community events 3" },
      { src: "https://picsum.photos/seed/community-4/1200/800", alt: "Community events 4" },
    ],
  },
];

// Flattened list of all images across categories, in order.
const FLAT: { categoryIndex: number; imageIndex: number }[] = CATEGORIES.flatMap(
  (category, ci) => category.images.map((_, ii) => ({ categoryIndex: ci, imageIndex: ii }))
);

export default function Gallery() {
  const [pos, setPos] = useState<number | null>(null);

  const active = pos !== null ? FLAT[pos] : null;
  const activeCategory = active ? CATEGORIES[active.categoryIndex] : null;
  const activeImage = active && activeCategory ? activeCategory.images[active.imageIndex] : null;

  useEffect(() => {
    if (pos === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPos(null);
      if (e.key === "ArrowRight")
        setPos((p) => (p === null ? p : (p + 1) % FLAT.length));
      if (e.key === "ArrowLeft")
        setPos((p) => (p === null ? p : (p - 1 + FLAT.length) % FLAT.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pos]);

  const open = (categoryIndex: number) => {
    const p = FLAT.findIndex((f) => f.categoryIndex === categoryIndex && f.imageIndex === 0);
    setPos(p >= 0 ? p : 0);
  };

  const close = () => setPos(null);

  const next = () => setPos((p) => (p === null ? p : (p + 1) % FLAT.length));
  const prev = () => setPos((p) => (p === null ? p : (p - 1 + FLAT.length) % FLAT.length));

  const jumpToCategory = (categoryIndex: number) => {
    const p = FLAT.findIndex((f) => f.categoryIndex === categoryIndex && f.imageIndex === 0);
    if (p >= 0) setPos(p);
  };

  const goToImage = (imageIndex: number) => {
    if (!active) return;
    const ci = active.categoryIndex;
    const p = FLAT.findIndex(
      (f) => f.categoryIndex === ci && f.imageIndex === imageIndex
    );
    if (p >= 0) setPos(p);
  };

  return (
    <section className="bg-ivory py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-dish">Gallery</p>
          <h2 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Moments from DISHARI</h2>
        </div>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, ci) => (
            <button
              key={category.name}
              type="button"
              onClick={() => open(ci)}
              className="group relative overflow-hidden cursor-pointer rounded-3xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <img
                src={category.cover}
                alt={category.name}
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-black/50 p-6 transition-opacity duration-300 group-hover:opacity-0">
                <span className="text-xl font-medium text-white drop-shadow-md">{category.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeCategory && activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeCategory.name}
        >
          <div className="relative w-full max-w-5xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category, ci) => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => jumpToCategory(ci)}
                    className={
                      "rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer " +
                      (activeCategory !== null && CATEGORIES.indexOf(activeCategory) === ci
                        ? "bg-gold text-forest"
                        : "bg-white/10 text-white hover:bg-white/20")
                    }
                  >
                    {category.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-black">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[75vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-3 py-2 text-white hover:bg-white/30 cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-3 py-2 text-white hover:bg-white/30 cursor-pointer"
              >
                ›
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {activeCategory.images.map((image, i) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goToImage(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={
                    "h-2.5 w-2.5 rounded-full transition-colors " +
                    (active !== null && i === active.imageIndex ? "bg-white" : "bg-white/40 hover:bg-white/70")
                  }
                />
              ))}
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
