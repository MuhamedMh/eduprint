"use client";

import { useEffect, useState } from "react";
import {
  Fingerprint,
  CheckCircle,
  Smartphone,
  Users,
  LayoutDashboard,
  ChevronLeft,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { demoFlowSteps } from "@/lib/mockData";

const iconMap = {
  Fingerprint,
  CheckCircle,
  Smartphone,
  Users,
  LayoutDashboard,
};

/** Animated demo flow showing the attendance pipeline */
export default function DemoFlow() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance through steps for live demo feel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % demoFlowSteps.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="demo-flow" className="section-padding gradient-navy text-white">
      <div className="container-app">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">كيف يعمل النظام؟</h2>
          <p className="mt-2 text-white/70">مسار الحضور من البصمة إلى لوحة المدير</p>
        </div>

        {/* Flow steps — horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute right-1/2 top-8 hidden h-0.5 w-[calc(100%-4rem)] translate-x-1/2 bg-white/20 lg:block" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {demoFlowSteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              const isActive = i === activeStep;
              const isPast = i < activeStep;

              return (
                <div key={step.step} className="relative">
                  <Card
                    className={`cursor-pointer border-0 text-center transition-all duration-500 ${
                      isActive
                        ? "scale-105 bg-gold text-navy shadow-lg shadow-gold/30"
                        : isPast
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-white/70"
                    }`}
                    onClick={() => setActiveStep(i)}
                  >
                    <div
                      className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                        isActive ? "bg-navy text-gold" : "bg-white/20"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium opacity-70">الخطوة {step.step}</span>
                    <h3 className="mt-1 text-sm font-bold">{step.title}</h3>
                    <p className={`mt-1 text-xs ${isActive ? "text-navy/70" : "opacity-60"}`}>
                      {step.description}
                    </p>
                  </Card>

                  {/* Arrow between steps on mobile */}
                  {i < demoFlowSteps.length - 1 && (
                    <div className="flex justify-center py-2 lg:hidden">
                      <ChevronLeft className="h-5 w-5 rotate-[-90deg] text-white/40" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress dots */}
        <div className="mt-8 flex justify-center gap-2">
          {demoFlowSteps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveStep(i)}
              className={`h-2 rounded-full transition-all ${
                i === activeStep ? "w-8 bg-gold" : "w-2 bg-white/30"
              }`}
              aria-label={`الخطوة ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
