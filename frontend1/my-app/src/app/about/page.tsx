"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-extrabold"
      >
        عن DermaCare Clinic
      </motion.h1>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-[2rem]">
          <Image
            src="/images/clinic-team.jpg"
            alt="فريق العيادة"
            fill
            className="object-cover"
          />
        </div>
        <p className="leading-8 text-muted">
          نحن عيادة جلدية تهتم ببشرة الإنسان بروح هادئة وعلم واضح. هوية العيادة
          مستمدة من الشعار: الوردي الناعم للرعاية، والأخضر المنعش للتجدد. نقدّم
          استشارات، جلسات تجديد، ومنتجات داعمة لروتين يومي آمن.
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["أطباء متخصصون", "تقييم طبي قبل أي جلسة"],
          ["بروتوكولات لطيفة", "نتائج تدريجية دون مبالغة"],
          ["منتجات مختارة", "ما نوصي به داخل العيادة فقط"],
        ].map(([title, text], i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl bg-pink/20 p-6"
          >
            <h3 className="font-bold">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
