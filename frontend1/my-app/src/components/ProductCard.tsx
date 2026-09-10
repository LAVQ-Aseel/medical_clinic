"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/src/lib/types";
import { useCart } from "@/src/context/CartContext";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group overflow-hidden rounded-[2rem] border border-mint/35 bg-white/90 shadow-sm transition-all hover:border-pink/60 hover:shadow-lg"
    >
      <div className="relative h-60 overflow-hidden bg-mint/10">
        <Image
          src={product.image_url}
          alt={product.product_name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <span className="absolute top-3 right-3 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-mint-deep backdrop-blur-md shadow">
          منتج طبي 🌿
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-ink group-hover:text-pink-deep transition-colors">
          {product.product_name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-mint/15 pt-3">
          <span className="text-lg font-extrabold text-ink">
            {product.price} <span className="text-xs font-normal">د.أ</span>
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleAdd}
            className={`rounded-full px-4 py-2 text-xs font-extrabold shadow-sm transition-all ${
              added
                ? "bg-mint-deep text-white"
                : "bg-pink text-ink hover:bg-pink-deep hover:text-white"
            }`}
          >
            {added ? "تمت الإضافة ✓" : "+ السلة"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

