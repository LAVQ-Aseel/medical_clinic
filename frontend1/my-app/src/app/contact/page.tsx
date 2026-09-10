"use client";

import { FormEvent, useState } from "react";
import { motion } from "motion/react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-mint/30 bg-white p-8"
      >
        <h1 className="text-3xl font-extrabold">تواصل معنا</h1>
        <p className="mt-2 text-sm text-muted">عمّان — هاتف 0790000000</p>
        <input
          required
          placeholder="الاسم"
          className="mt-6 w-full rounded-2xl border border-pink/40 px-4 py-3"
        />
        <input
          required
          type="email"
          placeholder="البريد"
          className="mt-3 w-full rounded-2xl border border-pink/40 px-4 py-3"
        />
        <textarea
          required
          placeholder="رسالتك"
          rows={5}
          className="mt-3 w-full rounded-2xl border border-pink/40 px-4 py-3"
        />
        <button className="mt-5 w-full rounded-full bg-mint py-3 font-bold">
          إرسال
        </button>
        {sent && (
          <p className="mt-4 text-center font-bold text-mint-deep">
            شكراً لك، تم استلام الرسالة.
          </p>
        )}
      </motion.form>
    </div>
  );
}
