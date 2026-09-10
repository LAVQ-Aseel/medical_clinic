"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/src/context/AuthContext";


export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("أنثى");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await register({
        username,
        email,
        password,
        phonenumber,
        age: Number(age),
        gender,
      });
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "تعذر إنشاء الحساب — يرجى التأكد من البيانات"
      );
    } finally {
      setBusy(false);
    }
  };


  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-mint/30 bg-white p-8 shadow-sm"
      >
        <Image src="/logo.png" alt="" width={140} height={54} className="mb-4" />
        <h1 className="text-2xl font-extrabold">إنشاء حساب</h1>

        {error && (
          <p className="mt-4 rounded-xl bg-pink/30 p-3 text-sm">{error}</p>
        )}

        <div className="mt-4">
          <label className="text-sm font-bold">الاسم</label>
          <input
            required
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-bold">البريد</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-bold">كلمة المرور</label>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-bold">الهاتف</label>
          <input
            required
            type="text"
            value={phonenumber}
            onChange={(e) => setPhonenumber(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-bold">العمر</label>
          <input
            required
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3 outline-none focus:border-mint"
          />
        </div>

        <label className="mt-4 block text-sm font-bold">الجنس</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3"
        >
          <option>أنثى</option>
          <option>ذكر</option>
        </select>

        <button
          disabled={busy}
          className="mt-6 w-full rounded-full bg-pink py-3 font-bold"
        >
          {busy ? "جاري الإنشاء..." : "تسجيل"}
        </button>

        <p className="mt-4 text-center text-sm text-muted">
          لديك حساب؟{" "}
          <Link href="/login" className="font-bold text-mint-deep">
            دخولي
          </Link>
        </p>
      </motion.form>
    </div>
  );
}