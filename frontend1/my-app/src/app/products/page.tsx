"use client";

import { ProductCard } from "@/src/components/ProductCard";
import { useClinic } from "@/src/context/ClinicContext";
import { motion } from "motion/react";

export default function ProductsPage() {
  const { products, loading } = useClinic();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-extrabold"
      >
        منتجات العناية بالبشرة
      </motion.h1>
      <p className="mt-2 text-muted">
        تركيبات مختارة من العيادة لدعم روتينك اليومي.
      </p>
      {loading && <p className="mt-8">جاري التحميل...</p>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard key={product.product_id} product={product} index={i} />
        ))}
      </div>
    </div>
  );
}
