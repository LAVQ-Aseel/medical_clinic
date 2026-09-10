"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/src/context/AuthContext";
import { useClinic } from "@/src/context/ClinicContext";
import { api } from "@/src/lib/api";
import Link from "next/link";

export default function BookingForm() {
  const search = useSearchParams();
  const router = useRouter();
  const { user, token } = useAuth();
  const { services } = useClinic();
  const preset = search.get("service") || "";
  const [serviceId, setServiceId] = useState(preset);
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const selected = useMemo(
    () => services.find((s) => String(s.services_id) === String(serviceId)),
    [services, serviceId]
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!user || !token) {
      router.push("/login");
      return;
    }
    setBusy(true);
    try {
      await api("/booking/newBook", {
        method: "POST",
        token,
        body: JSON.stringify({
          user_name: user.fullname,
          service_id: Number(serviceId),
          service_name: selected?.services_name,
          time,
        }),
      });
      setMessage("تم حجز الموعد بنجاح. نراك قريباً في العيادة.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "تعذر الحجز — تأكدي من تشغيل الخادم وتسجيل الدخول."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-pink/30 bg-white p-8 shadow-sm"
      >
        <h1 className="text-3xl font-extrabold">حجز موعد</h1>
        <p className="mt-2 text-sm text-muted">
          اختاري الخدمة والوقت المناسب. الحجز يتطلب حساباً مسجلاً.
        </p>
        {!user && (
          <p className="mt-4 rounded-xl bg-mint/30 p-3 text-sm">
            <Link href="/login" className="font-bold">
              سجّلي الدخول
            </Link>{" "}
            أولاً لإتمام الحجز.
          </p>
        )}
        {error && <p className="mt-4 rounded-xl bg-pink/30 p-3 text-sm">{error}</p>}
        {message && (
          <p className="mt-4 rounded-xl bg-mint/40 p-3 text-sm font-bold">{message}</p>
        )}
        <label className="mt-6 block text-sm font-bold">الخدمة</label>
        <select
          required
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3"
        >
          <option value="">اختاري خدمة</option>
          {services.map((s) => (
            <option key={s.services_id} value={s.services_id}>
              {s.services_name} — {s.price} د.أ
            </option>
          ))}
        </select>
        <label className="mt-4 block text-sm font-bold">التاريخ والوقت</label>
        <input
          required
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-pink/40 px-4 py-3"
        />
        <button
          disabled={busy}
          className="mt-6 w-full rounded-full bg-mint py-3 font-bold"
        >
          {busy ? "جاري الحجز..." : "تأكيد الحجز"}
        </button>
      </motion.form>
    </div>
  );
}
