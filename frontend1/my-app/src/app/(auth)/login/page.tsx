"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/src/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تسجيل الدخول");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative hidden h-[420px] overflow-hidden rounded-[2rem] md:block"
      >
        <Image
          src="/images/consultation.jpg"
          alt="استشارة جلدية"
          fill
          className="object-cover"
        />
      </motion.div>
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-[2rem] border border-pink/30 bg-white p-8 shadow-sm"
      >
        <Image src="/logo.png" alt="" width={140} height={54} className="mb-4" />
        <h1 className="text-2xl font-extrabold">تسجيل الدخول</h1>
        <p className="mt-1 text-sm text-muted">مرحباً بعودتك إلى DermaCare</p>
        {error && (
          <p className="mt-4 rounded-xl bg-pink/30 p-3 text-sm">{error}</p>
        )}
        <label className="mt-6 block text-sm font-bold">البريد</label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
        />
        <label className="mt-4 block text-sm font-bold">كلمة المرور</label>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
        />
        <button
          disabled={busy}
          className="mt-6 w-full rounded-full bg-mint py-3 font-bold disabled:opacity-60"
        >
          {busy ? "جاري الدخول..." : "دخول"}
        </button>
        <p className="mt-4 text-center text-sm text-muted">
          لا حساب لديك؟{" "}
          <Link href="/register" className="font-bold text-pink-deep">
        انشاء
          </Link>
        </p>
      </motion.form>
    </div>
  );
}
