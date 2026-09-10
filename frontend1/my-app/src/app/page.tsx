"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ServiceCard } from "@/src/components/ServiceCard";
import { ProductCard } from "@/src/components/ProductCard";
import { VideoShowcase } from "@/src/components/VideoShowcase";
import { useClinic } from "@/src/context/ClinicContext";

export default function HomePage() {
  const { services, products } = useClinic();

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-clinic.jpg"
            alt="عيادة DermaCare"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/70 to-pink/30" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-20 md:grid-cols-2 md:py-28">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 inline-block rounded-full bg-mint/80 px-4 py-1 text-sm font-bold">
              عيادة طبية للبشرة
            </p>
            <h1 className="text-4xl font-extrabold leading-snug md:text-5xl">
              بشرة أكثر نضارة مع{" "}
              <span className="text-pink-deep">Derma</span>
              <span className="text-mint-deep">Care</span>
            </h1>
            <p className="mt-4 max-w-md text-lg leading-8 text-muted">
              رعاية جلدية لطيفة وعلمية: استشارات، جلسات تجديد، ومنتجات مختارة
              داخل العيادة.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="rounded-full bg-mint px-6 py-3 font-bold text-ink shadow-sm"
              >
                احجزي موعدك
              </Link>
              <Link
                href="/services"
                className="rounded-full bg-pink px-6 py-3 font-bold"
              >
                اكتشفي الخدمات
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, delay: 0.15 }}
            className="justify-self-center rounded-[2.5rem] border-8 border-white bg-white/70 p-4 shadow-xl"
          >
            <Image
              src="/logo.png"
              alt="شعار DermaCare Clinic"
              width={320}
              height={220}
              className="h-auto w-72"
            />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <h2 className="text-3xl font-extrabold">خدمات العيادة</h2>
            <p className="mt-2 text-muted">جلسات مصممة لأنواع البشرة المختلفة</p>
          </div>
          <Link href="/services" className="font-bold text-pink-deep">
            عرض الكل
          </Link>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.slice(0, 3).map((service, i) => (
            <ServiceCard key={service.services_id} service={service} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-l from-mint/15 to-pink/20 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-80 overflow-hidden rounded-[2rem]"
          >
            <Image
              src="/images/clinic-team.jpg"
              alt="فريق العيادة"
              fill
              className="object-cover"
            />
          </motion.div>
          <div>
            <h2 className="text-3xl font-extrabold">خبرة طبية بلمسة لطيفة</h2>
            <p className="mt-4 leading-8 text-muted">
              نعتمد بروتوكولات جلدية آمنة، ونختار درجات الوردي والأخضر المنعش
              لهويتنا لأنها تعكس النعومة والتجدد — تماماً كما في شعار العيادة.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block rounded-full bg-pink px-5 py-2 font-bold"
            >
              تعرفي علينا
            </Link>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <VideoShowcase />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-3xl font-extrabold">منتجات العناية</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.product_id} product={product} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

