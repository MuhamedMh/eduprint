"use client";

import { Bell, Calendar, Clock, LogIn, LogOut, TrendingUp, User } from "lucide-react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import { parentStudent, parentNotifications } from "@/lib/mockData";

/** Mobile-first parent dashboard demo */
export default function ParentDashboard() {
  const student = parentStudent;

  return (
    <section id="parent" className="section-padding bg-gray-50">
      <div className="container-app">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-block rounded-full bg-navy/10 px-3 py-1 text-xs font-medium text-navy">
            لوحة الأهل
          </span>
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">متابعة ابنك لحظة بلحظة</h2>
          <p className="mt-2 text-gray-600">إشعارات فورية وتقارير أسبوعية وشهرية</p>
        </div>

        {/* Phone frame wrapper for mobile demo feel */}
        <div className="mx-auto max-w-md">
          <div className="overflow-hidden rounded-[2rem] border-4 border-navy/10 bg-white shadow-2xl shadow-navy/10">
            {/* App header */}
            <div className="gradient-navy px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-xl font-bold text-navy">
                  {student.avatar}
                </div>
                <div>
                  <h3 className="font-bold">{student.name}</h3>
                  <p className="text-sm text-white/70">{student.class}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-4">
              {/* Today's status */}
              <Card>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">حضر اليوم</span>
                  <StatusBadge status={student.status} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <div className="flex items-center gap-2 text-emerald-600">
                      <LogIn className="h-4 w-4" />
                      <span className="text-xs">وقت الدخول</span>
                    </div>
                    <p className="mt-1 text-lg font-bold text-navy">{student.checkIn}</p>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3">
                    <div className="flex items-center gap-2 text-blue-600">
                      <LogOut className="h-4 w-4" />
                      <span className="text-xs">وقت الخروج</span>
                    </div>
                    <p className="mt-1 text-lg font-bold text-navy">{student.checkOut}</p>
                  </div>
                </div>
              </Card>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="!p-3 text-center">
                  <Clock className="mx-auto h-5 w-5 text-amber-500" />
                  <p className="mt-1 text-2xl font-bold text-navy">{student.lateCount}</p>
                  <p className="text-xs text-gray-500">مرات التأخير</p>
                </Card>
                <Card className="!p-3 text-center">
                  <User className="mx-auto h-5 w-5 text-red-500" />
                  <p className="mt-1 text-2xl font-bold text-navy">{student.absentCount}</p>
                  <p className="text-xs text-gray-500">الغيابات</p>
                </Card>
              </div>

              {/* Reports */}
              <Card>
                <div className="flex items-center gap-2 text-navy">
                  <Calendar className="h-5 w-5 text-gold" />
                  <span className="font-semibold">التقارير</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button type="button" className="flex-1 rounded-xl bg-navy/5 py-2 text-sm font-medium text-navy hover:bg-navy/10">
                    تقرير أسبوعي
                  </button>
                  <button type="button" className="flex-1 rounded-xl bg-gold/10 py-2 text-sm font-medium text-gold-600 hover:bg-gold/20">
                    تقرير شهري
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 p-3">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm text-emerald-700">نسبة الحضور: {student.attendancePercent}%</span>
                </div>
              </Card>

              {/* Notifications */}
              <Card>
                <div className="mb-3 flex items-center gap-2">
                  <Bell className="h-5 w-5 text-gold" />
                  <span className="font-semibold text-navy">الإشعارات</span>
                </div>
                <div className="space-y-2">
                  {parentNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl p-3 text-sm ${
                        n.read ? "bg-gray-50 text-gray-600" : "border border-gold/30 bg-gold/5 text-navy"
                      }`}
                    >
                      <p>{n.message}</p>
                      <p className="mt-1 text-xs text-gray-400">{n.time}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
