import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { AppProviders } from "@/src/context/PostContext";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DermaCare Clinic | عيادة العناية بالبشرة",
  description:
    "عيادة DermaCare الجلدية: استشارات، جلسات تجديد البشرة، ومنتجات طبية مختارة.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} antialiased`}>
        <AppProviders>
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
