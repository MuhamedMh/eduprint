import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduPrint — نظام حضور ذكي للمدارس",
  description:
    "منصة متكاملة لتسجيل الحضور والغياب بالبصمة، متابعة الطلاب، إشعار الأهل، وتحسين الانضباط المدرسي.",
};

/** Root layout — Arabic RTL with Cairo font */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-arabic min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
