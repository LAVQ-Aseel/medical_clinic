"use client";

import { ServiceCard } from "@/src/components/ServiceCard";
import { VideoShowcase } from "@/src/components/VideoShowcase";
import { useClinic } from "@/src/context/ClinicContext";
import { motion } from "motion/react";

export default function ServicesPage() {
  const { services, loading } = useClinic();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <span className="inline-block rounded-full bg-mint/50 px-4 py-1 text-xs font-bold text-mint-deep">
          جلسات وعلاجات تجميلية متخصصة
        </span>
        <h1 className="mt-2 text-4xl font-extrabold">خدمات DermaCare Clinic</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted leading-relaxed">
          من الاستشارة الأولى حتى جلسات التجديد والتنظيف العميق — كل خدمة تُقدَّم وفق تقييم طبي دقيق وبتقنيات حديثة.
        </p>
      </motion.div>

      {loading && (
        <div className="py-12 text-center text-muted">جاري تحميل الخدمات...</div>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service, i) => (
          <ServiceCard key={service.services_id} service={service} index={i} />
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-pink/20">
        <VideoShowcase
          title="مقاطع تبيّن طريقة تطبيق الجلسات"
          subtitle="تابعي كيف تتم الجلسات في بيئة طبية معقمة وآمنة تماماً"
        />
      </div>
    </div>
  );
}

