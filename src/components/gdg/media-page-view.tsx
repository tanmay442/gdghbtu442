"use client";

import { useMemo, useState } from "react";
import Masonry, { type MasonryItem } from "@/components/Masonry";
import { DraftingLabel } from "@/components/gdg/drafting-label";
import {
  extractGoogleDriveFileId,
  getGoogleDrivePreviewUrl,
  getGoogleDriveThumbnailUrl,
  getGoogleDriveViewUrl,
} from "@/lib/google-drive";
import { useLiveMedia } from "@/lib/live-data";
import { cn } from "@/lib/utils";

type MediaFilter = "all" | "photos" | "videos";

export function MediaPageView() {
  const mediaItems = useLiveMedia();
  const [filter, setFilter] = useState<MediaFilter>("all");

  const { allItems, photoCount, videoCount } = useMemo(() => {
    const mapped: Array<MasonryItem & { readonly isVideo: boolean }> = [];
    let photos = 0;
    let videos = 0;

    mediaItems.forEach((item, index) => {
      const id = item.id ?? `media-${index + 1}`;
      if (item.mediaType === "video") {
        const fileId = extractGoogleDriveFileId(item.src);
        if (!fileId) return;
        videos += 1;
        mapped.push({
          id,
          img: getGoogleDriveThumbnailUrl(fileId, 1200),
          videoEmbedUrl: getGoogleDrivePreviewUrl(fileId),
          url: getGoogleDriveViewUrl(fileId),
          title: item.title,
          description: item.subtitle,
          alt: item.alt,
          isVideo: true,
        });
      } else {
        photos += 1;
        mapped.push({
          id,
          img: item.src,
          title: item.title,
          description: item.subtitle,
          alt: item.alt,
          isVideo: false,
        });
      }
    });

    return { allItems: mapped, photoCount: photos, videoCount: videos };
  }, [mediaItems]);

  const activeFilter: MediaFilter = videoCount === 0 ? "all" : filter;

  const masonryItems: readonly MasonryItem[] = useMemo(() => {
    if (activeFilter === "photos") {
      return allItems.filter((item) => !item.isVideo);
    }
    if (activeFilter === "videos") {
      return allItems.filter((item) => item.isVideo);
    }
    return allItems;
  }, [allItems, activeFilter]);

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 border-b border-[#dfd7c7] pb-8 dark:border-[#2a2620]">
        <DraftingLabel>GDG HBTU · MEDIA GALLERY</DraftingLabel>
        <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
          Moments from Campus
        </h1>
        <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
          Click any photo or video to view in the lightbox, or drag tiles to
          rearrange the gallery.
        </p>

        {videoCount > 0 ? (
          <div
            role="tablist"
            aria-label="Filter media gallery"
            className="mt-6 inline-flex items-center gap-1 rounded-[6px] border border-[#dcd4c3] bg-[#f9f5ec] p-1 dark:border-[#2e2a24] dark:bg-[#1b1916]"
          >
            {(
              [
                { id: "all", label: `All (${allItems.length})` },
                { id: "photos", label: `Photos (${photoCount})` },
                { id: "videos", label: `Videos (${videoCount})` },
              ] as const
            ).map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "cursor-pointer rounded-[4px] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
                    active
                      ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                      : "text-[#5c554b] hover:bg-[#ede5d4] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <Masonry
        key={`${activeFilter}-${masonryItems.length}`}
        items={masonryItems}
        columns="auto"
        columnWidth={280}
        gap={16}
        radius={10}
        animateFrom="bottom"
        stagger={0.04}
        blurToFocus={true}
        hoverEffect="zoom"
        captions="hover"
        lightbox={true}
        draggable={true}
      />
    </section>
  );
}
