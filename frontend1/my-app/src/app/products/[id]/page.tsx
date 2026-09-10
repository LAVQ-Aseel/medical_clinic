"use client";

import Image from "next/image";
import { use, useState } from "react";
import { motion } from "motion/react";
import { useClinic } from "@/src/context/ClinicContext";
import { useCart } from "@/src/context/CartContext";
import Link from "next/link";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { products } = useClinic();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const product = products.find((p) => String(p.product_id) === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p>المنتج غير موجود.</p>
        <Link href="/products" className="mt-4 inline-block font-bold text-pink-deep">
          عودة للمنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative h-[420px] overflow-hidden rounded-[2rem]"
      >
        <Image
          src={product.image_url}
          alt={product.product_name}
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <p className="text-sm font-bold text-mint-deep">منتجات العيادة</p>
        <h1 className="mt-2 text-3xl font-extrabold">{product.product_name}</h1>
        <p className="mt-4 leading-8 text-muted">{product.description}</p>
        <p className="mt-6 text-2xl font-extrabold">{product.price} د.أ</p>
        <button
          type="button"
          onClick={() => {
            add(product);
            setAdded(true);
          }}
          className="mt-6 rounded-full bg-pink px-8 py-3 font-bold"
        >
          {added ? "تمت الإضافة ✓" : "أضيفي للسلة"}
        </button>
      </motion.div>
    </div>
  );
}
