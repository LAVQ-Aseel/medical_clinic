"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/src/context/AuthContext";
import { useCart } from "@/src/context/CartContext";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/products", label: "المنتجات" },
  { href: "/booking", label: "احجزي موعدك" },
  { href: "/about", label: "عن العيادة" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-pink/30 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
          >
            <Image
              src="/logo.png"
              alt="DermaCare Clinic"
              width={150}
              height={58}
              priority
              className="h-14 w-auto"
            />
          </motion.div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  active
                    ? "bg-pink text-ink"
                    : "text-muted hover:bg-mint/30 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/cart"
            className="relative rounded-full bg-mint px-3 py-1.5 text-sm font-bold text-ink"
          >
            السلة
            {count > 0 && (
              <span className="absolute -top-1 -left-1 grid h-5 w-5 place-items-center rounded-full bg-pink text-[11px]">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link
                href="/profile"
                className="rounded-full border border-pink px-3 py-1.5 text-sm font-semibold"
              >
                {user.fullname}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-sm text-muted"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-muted">
                دخول
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-pink px-3 py-1.5 text-sm font-bold"
              >
                حساب جديد
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="md:hidden rounded-full bg-pink px-3 py-1 font-bold"
          onClick={() => setOpen((v) => !v)}
          aria-label="القائمة"
        >
          ☰
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-pink/20 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-pink/20"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/cart" onClick={() => setOpen(false)}>
                السلة ({count})
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  خروج
                </button>
              ) : (
                <Link href="/login" onClick={() => setOpen(false)}>
                  دخول
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
