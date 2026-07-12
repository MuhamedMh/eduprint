"use client";

import { Award, BarChart3, TrendingUp, UserCheck, UserMinus, Users } from "lucide-react";
import Card from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import {
  schoolStats,
  classComparison,
  topCommittedClass,
  topCommittedStudents,
} from "@/lib/mockData";

/** Principal analytics dashboard with charts */
export default function PrincipalDashboard() {
  const maxPercentage = Math.max(...classComparison.map((c) => c.percentage));

  // Donut chart segments
  const { presentToday, absentToday, lateToday, totalStudents } = schoolStats;
  const presentOnly = presentToday - lateToday;
  const donutTotal = presentOnly + lateToday + absentToday;
  const presentPct = (presentOnly / donutTotal) * 100;
  const latePct = (lateToday / donutTotal) * 100;
  const absentPct = (absentToday / donutTotal) * 100;

  return (
    <section id="principal" className="section-padding bg-gray-50">
      <div className="container-app">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-block rounded-full bg-navy/10 px-3 py-1 text-xs font-medium text-navy">
            لوحة المدير
          </span>
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">تحليلات المدرسة</h2>
          <p className="mt-2 text-gray-600">نظرة شاملة على حضور المدرسة اليوم</p>
        </div>

        {/* KPI cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          <StatCard label="إجمالي الطلاب" value={totalStudents.toLocaleString("ar-SA")} icon={Users} accent="navy" />
          <StatCard label="الحاضرون اليوم" value={presentToday.toLocaleString("ar-SA")} icon={UserCheck} accent="green" trend="+2.3% عن أمس" />
          <StatCard label="الغائبون اليوم" value={absentToday} icon={UserMinus} accent="red" />
          <StatCard label="نسبة الحضور العامة" value={`${schoolStats.overallPercentage}%`} icon={TrendingUp} accent="gold" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Donut chart */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-gold" />
              <h3 className="font-bold text-navy">توزيع الحضور اليوم</h3>
            </div>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
              {/* CSS donut */}
              <div
                className="relative h-40 w-40 rounded-full"
                style={{
                  background: `conic-gradient(
                    #10b981 0% ${presentPct}%,
                    #f59e0b ${presentPct}% ${presentPct + latePct}%,
                    #ef4444 ${presentPct + latePct}% 100%
                  )`,
                }}
              >
                <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-bold text-navy">{schoolStats.overallPercentage}%</span>
                  <span className="text-xs text-gray-500">حضور</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span>حاضر: {presentOnly}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span>متأخر: {lateToday}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span>غائب: {absentToday}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Top performers */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-gold" />
              <h3 className="font-bold text-navy">الأكثر التزامًا</h3>
            </div>
            <div className="mb-4 rounded-xl bg-gold/10 p-3">
              <p className="text-xs text-gray-500">أكثر صف التزامًا</p>
              <p className="font-bold text-navy">{topCommittedClass}</p>
            </div>
            <p className="mb-2 text-sm font-medium text-navy">أكثر الطلاب التزامًا</p>
            <div className="space-y-2">
              {topCommittedStudents.map((s, i) => (
                <div key={s.name} className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.class}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">{s.percent}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Class comparison bar chart */}
        <Card className="mt-6">
          <h3 className="mb-4 font-bold text-navy">مقارنة بين الصفوف</h3>
          <div className="space-y-3">
            {classComparison.map((cls) => (
              <div key={cls.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-navy">{cls.name}</span>
                  <span className="font-semibold text-gold">{cls.percentage}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(cls.percentage / maxPercentage) * 100}%`,
                      background: cls.percentage === maxPercentage
                        ? "linear-gradient(90deg, #c9a962, #dbc390)"
                        : "linear-gradient(90deg, #1a2744, #2a3f6b)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
