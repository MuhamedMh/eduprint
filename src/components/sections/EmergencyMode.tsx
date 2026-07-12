"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, ShieldAlert, Users, UserX, HelpCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { emergencyStats, unconfirmedStudents } from "@/lib/mockData";

/** Emergency evacuation mode screen */
export default function EmergencyMode() {
  const [activated, setActivated] = useState(false);
  const [evacuated, setEvacuated] = useState(false);

  return (
    <section id="emergency" className="section-padding">
      <div className="container-app">
        {/* Red alert header */}
        <div
          className={`mb-6 overflow-hidden rounded-2xl transition-all duration-500 ${
            activated ? "animate-pulse bg-red-600" : "bg-red-600"
          }`}
        >
          <div className="flex items-center justify-center gap-3 px-6 py-5 text-white">
            <AlertTriangle className="h-8 w-8" />
            <h2 className="text-xl font-bold sm:text-2xl">وضع الطوارئ والإخلاء</h2>
            <AlertTriangle className="h-8 w-8" />
          </div>
        </div>

        {/* Emergency stats */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Card className="border-2 border-emerald-200 bg-emerald-50/50 text-center">
            <Users className="mx-auto h-8 w-8 text-emerald-600" />
            <p className="mt-2 text-3xl font-bold text-navy">{emergencyStats.insideSchool}</p>
            <p className="text-sm text-gray-600">الموجودون داخل المدرسة</p>
          </Card>
          <Card className="border-2 border-red-200 bg-red-50/50 text-center">
            <UserX className="mx-auto h-8 w-8 text-red-600" />
            <p className="mt-2 text-3xl font-bold text-navy">{emergencyStats.absent}</p>
            <p className="text-sm text-gray-600">الغائبون</p>
          </Card>
          <Card className="border-2 border-amber-200 bg-amber-50/50 text-center">
            <HelpCircle className="mx-auto h-8 w-8 text-amber-600" />
            <p className="mt-2 text-3xl font-bold text-navy">{emergencyStats.unconfirmed}</p>
            <p className="text-sm text-gray-600">غير المؤكدين</p>
          </Card>
        </div>

        {/* Unconfirmed students list */}
        <Card className="mb-6 border-2 border-red-100">
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-600" />
            <h3 className="font-bold text-navy">طلاب لم يتم تأكيد خروجهم</h3>
          </div>
          <div className="space-y-2">
            {unconfirmedStudents.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-xl bg-red-50/50 p-3"
              >
                <div>
                  <p className="font-semibold text-navy">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.class}</p>
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400">آخر ظهور</p>
                  <p className="font-mono text-sm font-bold text-red-600">{s.lastSeen}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Action buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            variant="danger"
            size="lg"
            onClick={() => setActivated(true)}
            className={activated ? "ring-4 ring-red-300" : ""}
          >
            <AlertTriangle className="h-5 w-5" />
            تفعيل وضع الطوارئ
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => setEvacuated(true)}
          >
            <CheckCircle className="h-5 w-5" />
            تأكيد الإخلاء
          </Button>
        </div>

        {evacuated && (
          <div className="mt-4 animate-fade-in rounded-xl bg-emerald-50 p-4 text-center text-emerald-700">
            ✓ تم تأكيد الإخلاء بنجاح — جميع الطلاب في أمان
          </div>
        )}
      </div>
    </section>
  );
}
