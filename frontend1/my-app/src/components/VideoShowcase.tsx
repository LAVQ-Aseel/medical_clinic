"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { fallbackVideos } from "@/src/lib/catalog";
import type { VideoClip } from "@/src/lib/types";

import { useClinic } from "@/src/context/ClinicContext";

interface VideoShowcaseProps {
  videos?: VideoClip[];
  title?: string;
  subtitle?: string;
}

export function VideoShowcase({
  videos,
  title = "معرض الفيديو وعروض الجلسات",
  subtitle = "شاهدي نتائج العلاجات الجلدية وكيفية إجراء الجلسات داخل عيادة DermaCare",
}: VideoShowcaseProps) {
  const clinicCtx = useClinic();
  const displayVideos = videos || clinicCtx.videos || fallbackVideos;

  const [selectedVideo, setSelectedVideo] = useState<VideoClip | null>(null);
  const [activeTab, setActiveTab] = useState<string>("الكل");

  const categories = ["الكل", ...Array.from(new Set(displayVideos.map((v) => v.category)))];

  const filteredVideos =
    activeTab === "الكل"
      ? displayVideos
      : displayVideos.filter((v) => v.category === activeTab);


  return (
    <section className="relative overflow-hidden py-16">
      {/* Decorative gradient blur background */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full bg-pink/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-mint/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-pink/40 bg-pink/15 px-4 py-1.5 text-xs font-bold text-pink-deep"
          >
            <span>🎬</span> مقاطع فيديو العيادة
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl font-extrabold md:text-4xl"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-2 max-w-2xl text-base text-muted"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${
                activeTab === cat
                  ? "bg-pink-deep text-white shadow-md shadow-pink-deep/20 scale-105"
                  : "bg-white/80 text-muted hover:bg-pink/20 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredVideos.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => setSelectedVideo(video)}
              className="group relative cursor-pointer overflow-hidden rounded-[2rem] border border-pink/30 bg-white/80 p-3 shadow-sm transition-all hover:shadow-xl hover:border-pink-deep/50"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Duration Badge */}
                <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-md">
                  ⏱ {video.duration}
                </span>

                {/* Category Badge */}
                <span className="absolute top-2 right-2 rounded-full bg-mint-deep/90 px-2.5 py-0.5 text-[11px] font-bold text-white shadow">
                  {video.category}
                </span>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 grid place-items-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-pink-deep shadow-lg backdrop-blur-sm transition group-hover:bg-pink-deep group-hover:text-white"
                  >
                    <svg
                      className="h-6 w-6 translate-x-0.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="line-clamp-1 font-bold text-ink group-hover:text-pink-deep transition-colors">
                  {video.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {video.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2.5rem] border border-white/20 bg-slate-900 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedVideo.category} • مدة المقطع {selectedVideo.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-pink-deep"
                  aria-label="إغلاق"
                >
                  ✕
                </button>
              </div>

              {/* Video Player */}
              <div className="relative aspect-video w-full bg-black">
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  poster={selectedVideo.thumbnail}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Video Description */}
              <div className="p-6 bg-slate-900/90 text-white">
                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedVideo.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href="/booking"
                    className="rounded-full bg-pink-deep px-5 py-2 text-xs font-bold text-white transition hover:bg-pink-600"
                  >
                    احجزي الجلسة الآن ✨
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(null)}
                    className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    إغلاق
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
