import type { CSSProperties } from "react";
import {
  Fingerprint,
  Bell,
  Users,
  BarChart3,
  AlertTriangle,
  Trophy,
  FileText,
  Shield,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { features } from "@/lib/mockData";

const iconMap = {
  Fingerprint,
  Bell,
  Users,
  BarChart3,
  AlertTriangle,
  Trophy,
  FileText,
  Shield,
};

/** Platform features grid */
export default function Features() {
  return (
    <section id="features" className="section-padding bg-gray-50">
      <div className="container-app">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">مميزات المنصة</h2>
          <p className="mt-2 text-gray-600">
            EduPrint ليس مجرد جهاز بصمة — بل منصة متكاملة تربط الطالب والأهل والمعلم والإدارة
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <Card
                key={feature.title}
                hover
                className="group animate-fade-in-up opacity-0"
                style={{ animationDelay: `${i * 0.08}s`, animationFillMode: "forwards" } as CSSProperties}
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition group-hover:bg-gold/20 group-hover:text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-navy">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
