"use client";

import { useState } from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { ProjectLightbox } from "./ProjectLightbox";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export function ProjectGallery({ project }: { project: Project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!project.media || project.media.length === 0) return null;

  const images = project.media.filter((m) => m.type === "image");
  const otherMedia = project.media.filter((m) => m.type !== "image");

  const open = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section aria-labelledby="media-heading" className="border-t border-rule">
      <div className={cn(container, "grid gap-x-12 gap-y-8 py-12 md:grid-cols-[11rem_1fr] md:py-20 lg:grid-cols-[13rem_1fr]")}>
        <h2 id="media-heading" className="font-sans text-body font-semibold tracking-normal">
          Screens and media
        </h2>

        <div className="min-w-0 space-y-8">
          {images.length > 0 && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => open(0)}
                aria-label={`Enlarge: ${images[0].alt || project.title}`}
                className="relative block aspect-video w-full overflow-hidden rounded-md border border-rule bg-surface"
              >
                <Image
                  src={images[0].src}
                  alt={images[0].alt || `${project.title} screenshot`}
                  fill
                  sizes="(max-width: 1152px) 100vw, 900px"
                  className="object-contain"
                />
              </button>

              {images.length > 1 && (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {images.slice(1).map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => open(i + 1)}
                      aria-label={`Enlarge: ${img.alt || `${project.title} image ${i + 2}`}`}
                      className="relative block aspect-video overflow-hidden rounded-md border border-rule bg-surface"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt || `${project.title} image ${i + 2}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 300px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {otherMedia.map((item) =>
            item.type === "video" ? (
              <figure key={item.src}>
                <video controls preload="metadata" poster={item.poster} className="aspect-video w-full rounded-md border border-rule bg-surface">
                  <source src={item.src} type="video/mp4" />
                </video>
                {item.title && <figcaption className="mt-2 text-meta text-graphite">{item.title}</figcaption>}
              </figure>
            ) : (
              <figure key={item.src}>
                <div className="aspect-video w-full overflow-hidden rounded-md border border-rule bg-surface">
                  <iframe
                    src={item.src}
                    title={item.title || "Embedded media"}
                    loading="lazy"
                    className="h-full w-full border-0"
                    allowFullScreen
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
                {item.title && <figcaption className="mt-2 text-meta text-graphite">{item.title}</figcaption>}
              </figure>
            ),
          )}

        </div>
      </div>

      <ProjectLightbox
        media={images}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
