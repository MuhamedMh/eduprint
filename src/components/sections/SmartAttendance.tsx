"use client";

import { useState } from "react";
import { Fingerprint, Clock, LogOut, CheckCircle2 } from "lucide-react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import FingerprintScanner from "@/components/FingerprintScanner";
import { demoAttendance, statusLabels, type AttendanceStatus } from "@/lib/mockData";

const statusOptions: AttendanceStatus[] = ["present", "late", "absent", "early_leave"];

const statusDemo: Record<AttendanceStatus, { time: string; extra?: string }> = {
  present: { time: "07:55:12" },
  late: { time: "08:03:24", extra: "تأخير 3 دقائق" },
  absent: { time: "—" },
  early_leave: { time: "11:30:00", extra: "خرج مبكرًا" },
};

/** Smart attendance section with interactive demo card */
export default function SmartAttendance() {
  const [activeStatus, setActiveStatus] = useState<AttendanceStatus>("late");
  const demo = statusDemo[activeStatus];

  return (
    <section id="attendance" className="section-padding bg-white">
      <div className="container-app">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">الحضور الذكي</h2>
          <p className="mt-2 text-gray-600">تسجيل فوري بالبصمة مع متابعة دقيقة للحضور والغياب</p>
        </div>

        <div className="grid gap-8 xl:grid-cols-3 xl:gap-8">
          {/* Explanation cards */}
          <div className="space-y-4 xl:col-span-1">
            {[
              { icon: Fingerprint, title: "تسجيل الحضور بالبصمة خلال ثوانٍ", desc: "مسح سريع وآمن لتسجيل دخول وخروج الطالب" },
              { icon: Clock, title: "حساب التأخير بالدقيقة", desc: "تحديد دقائق التأخير تلقائياً مقارنة بوقت الدوام" },
              { icon: LogOut, title: "تسجيل الخروج المبكر", desc: "تنبيه فوري عند مغادرة الطالب قبل نهاية الدوام" },
              { icon: CheckCircle2, title: "حالة الطالب: حاضر / متأخر / غائب / خرج مبكرًا", desc: "أربع حالات واضحة لكل طالب في الوقت الفعلي" },
            ].map((item) => (
              <Card key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Live fingerprint scanner — student can scan here */}
          <div className="xl:col-span-1">
            <FingerprintScanner />
          </div>

          {/* Interactive demo attendance card */}
          <div className="xl:col-span-1">
            <Card className="relative overflow-hidden border-2 border-gold/30">
              <div className="absolute left-0 top-0 h-1 w-full gradient-gold" />
              <p className="mb-4 text-center text-sm font-medium text-gray-500">بطاقة حضور تجريبية</p>

              {/* Status selector */}
              <div className="mb-6 flex flex-wrap justify-center gap-2">
                {statusOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setActiveStatus(s)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      activeStatus === s
                        ? "bg-navy text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {statusLabels[s]}
                  </button>
                ))}
              </div>

              {/* Student card */}
              <div className="mx-auto max-w-xs rounded-2xl bg-gray-50 p-6 text-center transition-all duration-300">
                <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center">
                  <div className="absolute inset-0 animate-scan-pulse rounded-full bg-gold/20" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full gradient-navy text-2xl font-bold text-white">
                    أ
                  </div>
                  <Fingerprint className="absolute -bottom-1 -left-1 h-8 w-8 text-gold" />
                </div>
                <h4 className="text-lg font-bold text-navy">{demoAttendance.studentName}</h4>
                <p className="mt-1 font-mono text-2xl font-bold text-navy">{demo.time}</p>
                <div className="mt-3 flex justify-center">
                  <StatusBadge status={activeStatus} />
                </div>
                {demo.extra && (
                  <p className="mt-2 text-sm text-amber-600">{demo.extra}</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
