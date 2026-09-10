"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Service } from "@/src/lib/types";

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className="group overflow-hidden rounded-[2rem] border border-pink/30 bg-white/90 shadow-sm transition-all hover:border-pink-deep/50 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden bg-pink/10">
        <Image
          src={service.image_url}
          alt={service.services_name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
        <span className="absolute top-3 right-3 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-pink-deep backdrop-blur-md shadow">
          جلسة العيادة ✨
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-extrabold text-ink group-hover:text-pink-deep transition-colors">
          {service.services_name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {service.description}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-pink/15 pt-4">
          <div>
            <span className="text-xs text-muted block">السعر</span>
            <span className="text-lg font-extrabold text-mint-deep">
              {service.price} د.أ
            </span>
          </div>
          <Link
            href={`/booking?service=${service.services_id}`}
            className="rounded-full bg-mint px-5 py-2 text-sm font-extrabold text-ink shadow-sm transition-all hover:bg-mint-deep hover:text-white hover:shadow-md"
          >
            احجزي الآن
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

