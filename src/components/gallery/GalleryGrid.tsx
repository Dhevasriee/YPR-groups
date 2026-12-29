"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { X, Play } from "lucide-react";
import type { GalleryItemRecord } from "@/types/database";

interface GalleryGridProps {
  items: GalleryItemRecord[];
}

const CATEGORIES = [
  "All",
  "Construction",
  "Temples",
  "Stone Sculptures",
  "Architecture",
  "Real Estate",
  "Earth Movers",
  "Events & Videos",
] as const;

export function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<GalleryItemRecord | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#171717]/12 pb-5 sm:pb-6">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] border transition-colors cursor-pointer ${
              selectedCategory === category
                ? "bg-[#4B3828] border-[#4B3828] text-[#FFFFFF]"
                : "bg-[#FFFFFF] border-[#171717]/15 text-[#171717] hover:border-[#806448]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[#171717]/12 bg-[#F5F2EC] p-8 text-sm text-[#68645E]">
          No media items in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group border border-[#171717]/12 bg-[#FFFFFF] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F2EC] text-left cursor-pointer"
                aria-label={`Open ${item.title}`}
              >
                {item.media_type === "video" ? (
                  <>
                    {item.thumbnail_url ? (
                      <Image
                        src={item.thumbnail_url}
                        alt={item.alt_text || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-[#171717] flex items-center justify-center text-[#F5F2EC]/70 text-xs uppercase tracking-widest">
                        Project Video
                      </div>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center bg-[#171717]/30 group-hover:bg-[#171717]/45 transition-colors">
                      <span className="h-12 w-12 flex items-center justify-center bg-[#FFFFFF] text-[#4B3828]">
                        <Play className="h-5 w-5 fill-current" />
                      </span>
                    </span>
                  </>
                ) : (
                  <Image
                    src={item.media_url}
                    alt={item.alt_text || item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </button>
              <div className="p-5 space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#806448]">
                  {item.category}
                </span>
                <h2 className="font-serif text-lg font-semibold text-[#171717]">
                  {item.title}
                </h2>
                {item.description && (
                  <p className="text-xs text-[#68645E] line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/88 p-3 sm:p-8"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90svh] overflow-y-auto bg-[#FFFFFF] border border-[#171717]/20 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#171717]/10 mb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#806448]">
                  {activeItem.category}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#171717]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close lightbox"
                className="p-2 border border-[#171717]/15 text-[#171717] hover:bg-[#F5F2EC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeItem.media_type === "video" ? (
              <video
                controls
                autoPlay
                poster={activeItem.thumbnail_url || undefined}
                className="w-full aspect-video bg-[#171717]"
              >
                <source src={activeItem.media_url} />
              </video>
            ) : (
              <div className="relative aspect-[16/10] w-full bg-[#F5F2EC]">
                <Image
                  src={activeItem.media_url}
                  alt={activeItem.alt_text || activeItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            )}

            {activeItem.description && (
              <p className="mt-4 text-sm text-[#68645E]">
                {activeItem.description}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
