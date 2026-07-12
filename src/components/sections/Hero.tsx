"use client";

import {
  Fingerprint,
  Bell,
  BarChart3,
  AlertTriangle,
  Trophy,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { heroFeatures } from "@/lib/mockData";

const iconMap = {
  Fingerprint,
  Bell,
  BarChart3,
  AlertTriangle,
  Trophy,
};

/** Landing hero with CTA and feature preview cards */
export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden section-padding">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-navy/5 blur-3xl" />
      </div>

      <div className="container-app">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Text content */}
          <div className="animate-fade-in-up text-center lg:text-right">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold-600">
              <Sparkles className="h-4 w-4" />
              منصة حضور مدرسية متكاملة
            </div>
            <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl">
              EduPrint —{" "}
              <span className="text-gradient-gold">نظام حضور ذكي للمدارس</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
              منصة متكاملة لتسجيل الحضور والغياب، متابعة الطلاب، إشعار الأهل،
              وتحسين الانضباط المدرسي.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" onClick={() => document.getElementById("attendance")?.scrollIntoView({ behavior: "smooth" })}>
                عرض النظام
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("principal")?.scrollIntoView({ behavior: "smooth" })}
              >
                تجربة لوحة التحكم
              </Button>
            </div>
          </div>

          {/* Logo showcase */}
          <div className="flex justify-center animate-fade-in-up stagger-2 opacity-0">
            <div className="relative">
              <div className="absolute inset-0 animate-scan-pulse rounded-3xl" />
              <Image
                src="/logo.png"
                alt="EduPrint Logo"
                width={320}
                height={320}
                className="relative rounded-3xl shadow-2xl shadow-navy/10"
                priority
              />
            </div>
          </div>
        </div>

        {/* Feature preview cards */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {heroFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <Card
                key={feature.title}
                hover
                className={`animate-fade-in-up stagger-${i + 1} opacity-0 text-center`}
              >
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-navy/10 text-navy">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold text-navy sm:text-sm">{feature.title}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
