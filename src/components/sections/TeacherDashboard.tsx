"use client";

import { useMemo, useState } from "react";
import { Download, Filter, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import { classStudents, statusLabels, type AttendanceStatus } from "@/lib/mockData";

type FilterOption = "all" | AttendanceStatus;

/** Teacher / class educator dashboard with filtering */
export default function TeacherDashboard() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return classStudents;
    return classStudents.filter((s) => s.status === filter);
  }, [filter]);

  const present = classStudents.filter((s) => s.status === "present" || s.status === "late" || s.status === "early_leave").length;
  const percentage = Math.round((present / classStudents.length) * 100);

  const filters: { key: FilterOption; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "present", label: statusLabels.present },
    { key: "absent", label: statusLabels.absent },
    { key: "late", label: statusLabels.late },
  ];

  return (
    <section id="teacher" className="section-padding bg-white">
      <div className="container-app">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-2 inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold-600">
              لوحة المعلم / مربي الصف
            </span>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">الصف الثالث / أ</h2>
            <p className="mt-1 text-gray-600">متابعة حضور الطلاب في الوقت الفعلي</p>
          </div>
          <Button variant="secondary" className="shrink-0">
            <Download className="h-4 w-4" />
            تصدير التقرير
          </Button>
        </div>

        {/* Class summary */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Card className="text-center">
            <Users className="mx-auto h-5 w-5 text-navy" />
            <p className="mt-1 text-2xl font-bold text-navy">{classStudents.length}</p>
            <p className="text-xs text-gray-500">إجمالي الطلاب</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold text-emerald-600">{present}</p>
            <p className="text-xs text-gray-500">حاضر</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {classStudents.filter((s) => s.status === "absent").length}
            </p>
            <p className="text-xs text-gray-500">غائب</p>
          </Card>
          <Card className="text-center">
            <p className="text-2xl font-bold text-gold">{percentage}%</p>
            <p className="text-xs text-gray-500">نسبة حضور الصف</p>
          </Card>
        </div>

        {/* Attendance bar */}
        <Card className="mb-6">
          <p className="mb-2 text-sm font-medium text-navy">نسبة الحضور</p>
          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full gradient-gold transition-all duration-700"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">تقرير سريع للصف — {present} من {classStudents.length} طالب</p>
        </Card>

        {/* Filter chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                filter === f.key ? "bg-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Student list */}
        <div className="space-y-2">
          {filtered.map((student, i) => (
            <Card
              key={student.id}
              className="flex items-center justify-between gap-3 !py-3 animate-fade-in-up opacity-0"
              style={{ animationDelay: `${i * 0.05}s`, animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 text-sm font-bold text-navy">
                  {student.avatar}
                </div>
                <div>
                  <p className="font-semibold text-navy">{student.name}</p>
                  {student.checkIn && (
                    <p className="text-xs text-gray-400">دخول: {student.checkIn}</p>
                  )}
                </div>
              </div>
              <StatusBadge status={student.status} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
