"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageViewerProps {
  images: string[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function ImageViewer({ images, initialIndex, isOpen, onClose, title }: ImageViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const touchDelta = useRef(0);

  useEffect(() => {
    if (isOpen) setIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (isOpen) setZoom(1);
  }, [index, isOpen]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.5, 3));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.5, 1));
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    touchDelta.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    touchDelta.current = e.touches[0].clientX - touchStart.current.x;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDelta.current) > 60) {
      if (touchDelta.current < 0) goNext();
      else goPrev();
    }
    touchStart.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setZoom((z) => Math.min(Math.max(z + (e.deltaY > 0 ? -0.2 : 0.2), 1), 3));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a]/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 md:px-10 py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {title && (
                <span className="text-xs tracking-[0.25em] uppercase text-white/70 font-light">
                  {title}
                </span>
              )}
              {images.length > 1 && (
                <span className="text-xs tracking-widest text-white/35 font-light">
                  {index + 1} / {images.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.5, 1))}
                className="p-2 text-white/60 hover:text-white transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut size={18} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.5, 3))}
                className="p-2 text-white/60 hover:text-white transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
              <button
                onClick={onClose}
                className="p-2 text-white/60 hover:text-white transition-colors"
                aria-label="Close viewer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-4 md:left-8 z-10 p-3 text-white/40 hover:text-white transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft size={32} strokeWidth={1} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-4 md:right-8 z-10 p-3 text-white/40 hover:text-white transition-colors"
                aria-label="Next image"
              >
                <ChevronRight size={32} strokeWidth={1} />
              </button>
            </>
          )}

          {/* Image — framed, full visibility */}
          <motion.div
            key={index}
            className="relative w-full h-full flex items-center justify-center px-6 md:px-12 py-24 md:py-28"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
          >
            <div
              className="relative transition-transform duration-300 ease-out max-w-[min(92vw,1100px)] max-h-[min(85vh,900px)]"
              style={{ transform: `scale(${zoom})` }}
            >
              {/* Lightbox frame */}
              <div className="relative overflow-hidden bg-surface shadow-[0_32px_100px_-24px_rgba(0,0,0,0.75)]">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-foreground/40 to-transparent" />
                <div className="relative px-4 pt-4 pb-4 md:px-7 md:pt-7 md:pb-6">
                  <span aria-hidden className="absolute top-3 left-3 md:top-4 md:left-4 w-5 h-5 border-t border-l border-white/25" />
                  <span aria-hidden className="absolute top-3 right-3 md:top-4 md:right-4 w-5 h-5 border-t border-r border-white/25" />
                  <span aria-hidden className="absolute bottom-3 left-3 md:bottom-4 md:left-4 w-5 h-5 border-b border-l border-white/25" />
                  <span aria-hidden className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-5 h-5 border-b border-r border-white/25" />
                  <div className="bg-background ring-1 ring-border p-3 md:p-5 flex items-center justify-center">
                    <Image
                      src={images[index]}
                      alt={title ? `${title} preview` : `Image ${index + 1}`}
                      width={1800}
                      height={2200}
                      className="w-auto h-auto max-w-full max-h-[min(78vh,820px)] object-contain"
                      sizes="100vw"
                      priority
                    />
                  </div>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-white/5 via-white/20 to-white/5" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ClickableImageProps {
  src: string;
  alt: string;
  allImages: string[];
  imageIndex: number;
  className?: string;
  aspectRatio?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
}

export function ClickableImage({
  src,
  alt,
  allImages,
  imageIndex,
  className,
  aspectRatio,
  fill = true,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: ClickableImageProps) {
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={cn("image-hover-overlay block w-full text-left", className)}
        onClick={() => setViewerOpen(true)}
        aria-label={`View ${alt} fullscreen`}
        style={aspectRatio ? { aspectRatio } : undefined}
      >
        <div className={cn("relative w-full", fill && !aspectRatio ? "aspect-[16/10]" : "h-full")}>
          <Image
            src={src}
            alt={alt}
            fill={fill}
            className="object-cover"
            sizes={sizes}
            priority={priority}
          />
        </div>
      </button>
      <ImageViewer
        images={allImages}
        initialIndex={imageIndex}
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />
    </>
  );
}
