"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Expand } from "lucide-react";

const FsLightbox = dynamic(() => import("fslightbox-react"), { ssr: false });

// Buttons default to inline-block; the image and overlay are absolutely
// positioned, so only display and padding need resetting.
const buttonReset = "block p-0";
// Same focus ring as the DS controls (Button, Chip, ToggleGroup).
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export const ProjectGallery = ({ images, title }: ProjectGalleryProps) => {
  const t = useTranslations("Projects.gallery");
  const [toggler, setToggler] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [productIndex, setProductIndex] = useState(0);
  // FsLightbox drops focus on <body> when it closes; return it to the opener.
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const openLightboxOnIndex = (index: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setProductIndex(index);
    setHasOpened(true);
    setToggler((prev) => !prev);
  };

  if (!images || images.length === 0) return null;

  const mainImage = images[0];
  const gridImages = images.slice(1);

  return (
    <div className="space-y-4">
      <button
        type="button"
        aria-label={t("openMain", { title })}
        className={`relative group cursor-zoom-in overflow-hidden rounded-2xl border border-base-content/10 bg-base-200/50 aspect-video w-full ${buttonReset} ${focusRing}`}
        onClick={(e) => openLightboxOnIndex(0, e.currentTarget)}
      >
        <Image
          src={mainImage}
          alt={t("mainAlt", { title })}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          priority
          sizes="(max-width: 768px) 100vw, 900px"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center">
          <Expand className="text-white w-8 h-8" />
        </div>
        {images.length > 1 && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 text-white text-xs font-mono px-2.5 py-1 backdrop-blur-xs"
          >
            <Expand className="w-3 h-3" />1 / {images.length}
          </span>
        )}
      </button>

      {gridImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gridImages.map((img, index) => (
            <button
              type="button"
              key={index}
              aria-label={t("openImage", { title, index: index + 1 })}
              className={`relative group cursor-pointer overflow-hidden rounded-xl border border-base-content/10 bg-base-200/50 aspect-[4/3] w-full ${buttonReset} ${focusRing}`}
              onClick={(e) => openLightboxOnIndex(index + 1, e.currentTarget)}
            >
              <Image
                src={img}
                alt={t("imageAlt", { title, index: index + 1 })}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </button>
          ))}
        </div>
      )}

      {hasOpened && (
        <FsLightbox
          toggler={toggler}
          sources={images}
          sourceIndex={productIndex}
          type="image"
          onClose={() => openerRef.current?.focus()}
        />
      )}
    </div>
  );
};
