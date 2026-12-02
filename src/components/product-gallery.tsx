import Image from "next/image";
import type { Img } from "@/lib/catalog";

/**
 * Mobile/tablet: edge-to-edge swipeable strip with a peek of the next image.
 * Desktop: stacked editorial grid, lead image full width, details in pairs.
 */
export function ProductGallery({ images, name }: { images: Img[]; name: string }) {
  // With an even number of images the last one would sit alone; span it.
  const spanLast = images.length > 1 && (images.length - 1) % 2 === 1;

  return (
    <section aria-label={`${name} images`}>
      <ul
        tabIndex={0}
        className="flex snap-x snap-mandatory scroll-px-gutter gap-grid overflow-x-auto px-gutter [scrollbar-width:none] lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0"
      >
        {images.map((image, index) => {
          const wide = index === 0 || (spanLast && index === images.length - 1);
          return (
            <li
              key={image.src}
              className={`media-product media-cover w-[86%] shrink-0 snap-start md:w-[60%] lg:w-auto ${
                wide ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload={index === 0}
                sizes={
                  wide
                    ? "(min-width: 64rem) 58vw, (min-width: 48rem) 60vw, 86vw"
                    : "(min-width: 64rem) 29vw, (min-width: 48rem) 60vw, 86vw"
                }
              />
            </li>
          );
        })}
      </ul>
      {images.length > 1 && (
        <p className="mt-3 px-gutter text-caption text-muted lg:hidden">
          {images.length} images. Swipe to see more.
        </p>
      )}
    </section>
  );
}
