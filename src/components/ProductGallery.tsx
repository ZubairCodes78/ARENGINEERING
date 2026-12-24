"use client";

import MachineImagePending from "./MachineImagePending";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  if (!images.length) return <MachineImagePending />;
  const multiple = images.length > 1;

  const goTo = (next: number) => {
    setActive((next + images.length) % images.length);
  };

  const handleTouchEnd = (x: number) => {
    if (touchStart === null) return;
    const distance = touchStart - x;
    if (Math.abs(distance) > 42) {
      goTo(active + (distance > 0 ? 1 : -1));
    }
    setTouchStart(null);
  };

  return (
    <>
      <div className="relative">
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-light-gray"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
        >
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              disabled={index !== active}
              onClick={() => setLightbox(true)}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                index === active
                  ? "translate-x-0 opacity-100"
                  : index < active
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
              }`}
              aria-label={`Open ${productName} image ${index + 1}`}
            >
              <Image
                src={image}
                alt={`${productName} image ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(min-width: 1280px) 38vw, 100vw"
                className="object-contain"
              />
            </button>
          ))}
        </div>

        {multiple && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <button type="button" onClick={() => goTo(active - 1)} className="p-2 text-primary" aria-label="Previous product image">
              <ChevronLeft className="h-5 w-5" />
            </button>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`relative aspect-[4/3] w-1/5 overflow-hidden rounded-md border ${
                active === index ? "border-secondary ring-2 ring-secondary/15" : "border-border hover:border-secondary/50"
              }`}
              aria-label={`Show ${productName} thumbnail ${index + 1}`}
            >
              <Image src={image} alt={`${productName} thumbnail ${index + 1}`} fill sizes="160px" className="object-contain" />
            </button>
          ))}
            <button type="button" onClick={() => goTo(active + 1)} className="p-2 text-primary" aria-label="Next product image">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/92 p-5" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="absolute z-10 right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          {multiple && (
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            className="absolute left-5 z-10 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary md:flex"
            aria-label="Previous lightbox image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          )}
          <div className="relative h-[72vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-black">
            <Image src={images[active]} alt={`${productName} enlarged image`} fill sizes="90vw" className="object-contain" />
          </div>
          {multiple && (
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            className="absolute right-5 z-10 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary md:flex"
            aria-label="Next lightbox image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          )}
        </div>
      )}
    </>
  );
}
