import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-pink/30 bg-gradient-to-l from-pink/20 via-white to-mint/20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <Image src="/logo.png" alt="DermaCare" width={140} height={54} />
          <p className="mt-3 text-sm leading-7 text-muted">
            عيادة DermaCare للعناية بالبشرة: استشارات طبية، جلسات تجميلية لطيفة،
            ومنتجات مختارة بعناية.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-bold">روابط سريعة</h3>
          <div className="flex flex-col gap-2 text-sm text-muted">
            <Link href="/services">الخدمات</Link>
            <Link href="/products">المنتجات</Link>
            <Link href="/booking">حجز موعد</Link>
            <Link href="/contact">تواصل معنا</Link>
          </div>
        </div>
        <div className="text-sm leading-7 text-muted">
          <h3 className="mb-3 font-bold text-ink">تواصل</h3>
          <p>عمّان — الأردن</p>
          <p>هاتف: 0790000000</p>
          <p>البريد: hello@dermacare.clinic</p>
          <p>السبت–الخميس: 10ص – 8م</p>
        </div>
      </div>
      <p className="border-t border-pink/20 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} DermaCare Clinic — جميع الحقوق محفوظة
      </p>
    </footer>
  );
}
