"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/src/context/CartContext";
import { motion } from "motion/react";

export default function CartPage() {
  const { items, changeQty, remove, total, clear } = useCart();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">سلة المنتجات</h1>
      {items.length === 0 ? (
        <p className="mt-8 text-muted">
          السلة فارغة.{" "}
          <Link href="/products" className="font-bold text-pink-deep">
            تسوّقي الآن
          </Link>
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <motion.div
              layout
              key={item.product_id}
              className="flex items-center gap-4 rounded-3xl border border-pink/25 bg-white p-4"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl">
                <Image
                  src={item.image_url}
                  alt={item.product_name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-bold">{item.product_name}</p>
                <p className="text-sm text-muted">{item.price} د.أ</p>
              </div>
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  changeQty(item.product_id, Number(e.target.value))
                }
                className="w-16 rounded-xl border border-pink/40 px-2 py-1 text-center"
              />
              <button
                type="button"
                onClick={() => remove(item.product_id)}
                className="text-sm text-muted"
              >
                حذف
              </button>
            </motion.div>
          ))}
          <div className="flex items-center justify-between pt-4">
            <p className="text-xl font-extrabold">الإجمالي: {total.toFixed(2)} د.أ</p>
            <button
              type="button"
              onClick={clear}
              className="rounded-full bg-mint px-6 py-2 font-bold"
            >
              إتمام الطلب
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
