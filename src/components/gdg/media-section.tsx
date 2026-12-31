"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DraftingLabel } from "@/components/gdg/drafting-label";
import { useIsMobile } from "@/hooks/use-mobile";
import { useLiveMedia } from "@/lib/live-data";

const FlexCarousel = dynamic(
  () => import("@/components/ui/FlexCarousel"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] w-full items-center justify-center text-[13px] font-medium text-[#7a7265] sm:h-[580px] lg:h-[640px]">
        Loading media gallery…
      </div>
    ),
  }
);

const HOME_CAROUSEL_LIMIT = 18;

export function MediaSection() {
  const isMobile = useIsMobile();
  const mediaItems = useLiveMedia();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  const previewItems = mediaItems
    .filter((item) => item.mediaType !== "video")
    .slice(0, HOME_CAROUSEL_LIMIT);

  return (
    <section
      id="media"
      aria-labelledby="media-heading"
      className="w-full scroll-mt-20 border-b border-[#dfd7c7] py-16 lg:py-24 dark:border-[#2a2620]"
    >
      <div className="mx-auto mb-6 flex max-w-[1360px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-10 lg:px-14">
        <div>
          <DraftingLabel>MEDIA</DraftingLabel>
          <h2
            id="media-heading"
            className="text-[26px] font-bold tracking-[-0.01em] text-[#1e1c19] sm:text-[32px] dark:text-[#f3ede0]"
          >
            Moments from Campus
          </h2>
          <p className="mt-1 text-[13px] text-[#665f54] dark:text-[#9e9587]">
            Drag, swipe horizontally, or tap any frame to expand.
          </p>
        </div>

        <Link
          href="/media"
          className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
        >
          <span>View All Media</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <div
        ref={stageRef}
        className="relative h-[400px] w-full overflow-hidden sm:h-[580px] lg:h-[640px]"
      >
        {inView ? (
          <FlexCarousel
            key={`${isMobile ? "mobile" : "desktop"}-${previewItems.length}`}
            items={previewItems}
            preset={isMobile ? "arch" : "liquid"}
            intro="rise"
            fit={isMobile ? "square" : "natural"}
            cardHeight={isMobile ? 0.52 : 0.62}
            gap={isMobile ? 12 : 16}
            radius={8}
            bend={isMobile ? 0.08 : undefined}
            reach={isMobile ? 0.55 : undefined}
            dispersion={isMobile ? 0.1 : undefined}
            squeeze={isMobile ? 0.08 : 0.2}
            focusOnClick={true}
            captions={true}
            captureWheel={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[13px] font-medium text-[#7a7265]">
            Loading media gallery…
          </div>
        )}
      </div>
    </section>
  );
}
