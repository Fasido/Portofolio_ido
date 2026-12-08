"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, CalendarDays } from "lucide-react";
import { useLanguage } from "@/lib/KonteksBahasa";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/* Lightbox foto — dirender lewat portal agar menutupi seluruh layar */
function PhotoLightbox({
  photo,
  onClose,
}: {
  photo: { src: string; caption: string } | null;
  onClose: () => void;
}) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          key="activity-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/90"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:scale-110 transition-transform"
          >
            <X size={18} />
          </button>
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-zinc-300">
              {photo.caption}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function BagianAktivitas() {
  const { t } = useLanguage();
  const [activePhoto, setActivePhoto] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    document.body.style.overflow = activePhoto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <section
      id="activities"
      className="akt-section py-24 sm:py-32"
      style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-black akt-title tracking-tight mb-4 text-center"
          >
            {t.activities.title}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="akt-text max-w-xl mb-16 leading-relaxed text-center mx-auto"
          >
            {t.activities.subtitle}
          </motion.p>
        </motion.div>

        <div className="space-y-8">
          {t.activities.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="akt-card overflow-hidden rounded-3xl transition-colors duration-500"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 sm:p-10 flex flex-col">
                  <span className="akt-badge self-start inline-block px-3 py-1 text-[10px] font-bold tracking-[0.2em] mb-6">
                    {item.category}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-black akt-title tracking-tight mb-4">
                    {item.title}
                  </h3>

                  <div className="akt-text flex flex-wrap gap-x-5 gap-y-2 mb-6 text-sm">
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={14} />
                      {item.organization}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={14} />
                      {item.period}
                    </span>
                  </div>

                  <p className="akt-text leading-relaxed mb-6">{item.description}</p>

                  <ul className="space-y-2 mb-8">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="akt-text-strong flex gap-3 text-sm leading-relaxed">
                        <span className="akt-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="akt-chip px-3 py-1.5 rounded-full text-xs font-medium tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="akt-photos grid grid-cols-2 gap-px border-t lg:border-t-0 lg:border-l lg:min-h-[32rem] lg:grid-rows-[1.35fr_1fr]">
                  {item.photos.map((photo, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePhoto(photo)}
                      aria-label={`${t.activities.viewPhoto}: ${photo.caption}`}
                      className={`akt-photo group relative overflow-hidden text-left ${
                        i === 0
                          ? "col-span-2 h-56 sm:h-72 lg:h-auto"
                          : "h-56 sm:h-64 lg:h-auto"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        unoptimized={true}
                        className="object-cover group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                        <span className="text-xs text-zinc-200">{photo.caption}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}