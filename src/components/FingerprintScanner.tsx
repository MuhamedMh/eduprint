"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Fingerprint,
  LogIn,
  LogOut,
  CheckCircle2,
  RotateCcw,
  Bell,
  Scan,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { classStudents, type Student } from "@/lib/mockData";
import { calculateScanResult, type ScanResult, type ScanType } from "@/lib/attendance";

type ScanPhase = "idle" | "scanning" | "success";

interface ScanRecord {
  id: string;
  student: Student;
  result: ScanResult;
  timestamp: number;
}

const SCAN_DURATION_MS = 2200;

/** Interactive fingerprint scanner — student selects profile and scans */
export default function FingerprintScanner() {
  const [selectedId, setSelectedId] = useState(classStudents[0].id);
  const [scanType, setScanType] = useState<ScanType>("check_in");
  const [phase, setPhase] = useState<ScanPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanRecord[]>([]);
  const [showNotification, setShowNotification] = useState(false);

  const scanTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  const selectedStudent = classStudents.find((s) => s.id === selectedId) ?? classStudents[0];
  const scanTypeRef = useRef(scanType);
  const selectedStudentRef = useRef(selectedStudent);

  scanTypeRef.current = scanType;
  selectedStudentRef.current = selectedStudent;

  const clearScanTimer = useCallback(() => {
    if (scanTimerRef.current) {
      clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearScanTimer(), [clearScanTimer]);

  /** Start fingerprint scan animation */
  const startScan = useCallback(() => {
    if (phase === "scanning") return;

    clearScanTimer();
    setPhase("scanning");
    setProgress(0);
    setLastResult(null);
    setShowNotification(false);
    startTimeRef.current = Date.now();

    scanTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / SCAN_DURATION_MS) * 100);
      setProgress(pct);

      if (pct >= 100) {
        clearScanTimer();
        const result = calculateScanResult(scanTypeRef.current);
        setLastResult(result);
        setPhase("success");
        setHistory((prev) => [
          {
            id: `${Date.now()}`,
            student: selectedStudentRef.current,
            result,
            timestamp: Date.now(),
          },
          ...prev.slice(0, 4),
        ]);
        setShowNotification(true);

        // Haptic feedback on supported devices
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(100);
        }
      }
    }, 30);
  }, [phase, clearScanTimer]);

  /** Reset for another scan */
  const resetScan = () => {
    clearScanTimer();
    setPhase("idle");
    setProgress(0);
    setLastResult(null);
    setShowNotification(false);
  };

  const progressRing = 2 * Math.PI * 54;
  const strokeOffset = progressRing - (progress / 100) * progressRing;

  return (
    <div id="fingerprint-scan" className="mx-auto w-full max-w-md">
      <Card className="relative overflow-hidden border-2 border-navy/10 !p-0">
        {/* Scanner header — mimics school kiosk device */}
        <div className="gradient-navy px-5 py-4 text-center text-white">
          <div className="mb-1 flex items-center justify-center gap-2">
            <Scan className="h-5 w-5 text-gold" />
            <span className="text-sm font-medium text-gold">جهاز EduPrint</span>
          </div>
          <h3 className="text-lg font-bold">سجّل حضورك بالبصمة</h3>
          <p className="mt-1 text-xs text-white/70">اختر اسمك ثم ضع إصبعك على الماسح</p>
        </div>

        <div className="space-y-5 p-5">
          {/* Student picker — horizontal scroll on mobile */}
          <div>
            <p className="mb-2 text-xs font-medium text-gray-500">من أنت؟</p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {classStudents.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  disabled={phase === "scanning"}
                  onClick={() => setSelectedId(student.id)}
                  className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-2 transition ${
                    selectedId === student.id
                      ? "bg-navy text-white shadow-md"
                      : "bg-gray-100 text-navy hover:bg-gray-200"
                  } ${phase === "scanning" ? "opacity-60" : ""}`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                      selectedId === student.id ? "bg-gold text-navy" : "bg-white text-navy"
                    }`}
                  >
                    {student.avatar}
                  </span>
                  <span className="max-w-[4.5rem] truncate text-[10px] font-medium">
                    {student.name.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-sm font-semibold text-navy">{selectedStudent.name}</p>
            <p className="text-center text-xs text-gray-400">{selectedStudent.class}</p>
          </div>

          {/* Check-in / Check-out toggle */}
          <div className="flex gap-2 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              disabled={phase === "scanning"}
              onClick={() => setScanType("check_in")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                scanType === "check_in" ? "bg-white text-navy shadow-sm" : "text-gray-500"
              }`}
            >
              <LogIn className="h-4 w-4" />
              تسجيل دخول
            </button>
            <button
              type="button"
              disabled={phase === "scanning"}
              onClick={() => setScanType("check_out")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                scanType === "check_out" ? "bg-white text-navy shadow-sm" : "text-gray-500"
              }`}
            >
              <LogOut className="h-4 w-4" />
              تسجيل خروج
            </button>
          </div>

          {/* Fingerprint scan pad */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              disabled={phase === "scanning" || phase === "success"}
              onClick={startScan}
              className={`relative flex h-36 w-36 items-center justify-center rounded-full transition-all duration-300 ${
                phase === "scanning"
                  ? "scale-105 bg-gold/20 ring-4 ring-gold/40"
                  : phase === "success"
                    ? "bg-emerald-50 ring-4 ring-emerald-300"
                    : "cursor-pointer bg-navy/5 hover:bg-gold/10 hover:ring-2 hover:ring-gold/30 active:scale-95"
              }`}
              aria-label="مسح البصمة"
            >
              {/* Progress ring */}
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                {phase === "scanning" && (
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#c9a962"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={progressRing}
                    strokeDashoffset={strokeOffset}
                    className="transition-all duration-75"
                  />
                )}
              </svg>

              {/* Icon / success state */}
              {phase === "success" ? (
                <CheckCircle2 className="relative h-16 w-16 text-emerald-500 animate-fade-in" />
              ) : (
                <Fingerprint
                  className={`relative h-16 w-16 transition-colors ${
                    phase === "scanning" ? "animate-pulse text-gold" : "text-navy"
                  }`}
                />
              )}

              {/* Scan line animation while scanning */}
              {phase === "scanning" && (
                <div className="pointer-events-none absolute inset-4 overflow-hidden rounded-full">
                  <div className="animate-scan-line absolute left-0 right-0 h-0.5 bg-gold/80" />
                </div>
              )}
            </button>

            <p className="mt-4 text-center text-sm text-gray-500">
              {phase === "idle" && "اضغط على البصمة لبدء المسح"}
              {phase === "scanning" && `جاري المسح... ${Math.round(progress)}%`}
              {phase === "success" && "تم التسجيل بنجاح ✓"}
            </p>
          </div>

          {/* Success result card */}
          {phase === "success" && lastResult && (
            <div className="animate-fade-in-up space-y-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-navy text-lg font-bold text-white">
                    {selectedStudent.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-navy">{selectedStudent.name}</p>
                    <p className="text-xs text-gray-500">
                      {lastResult.scanType === "check_in" ? "دخول" : "خروج"}
                    </p>
                  </div>
                </div>
                <StatusBadge status={lastResult.status} />
              </div>

              <div className="rounded-xl bg-white p-3 text-center">
                <p className="text-xs text-gray-400">الوقت</p>
                <p className="font-mono text-2xl font-bold text-navy">{lastResult.time}</p>
                {lastResult.lateMinutes !== undefined && lastResult.lateMinutes > 0 && (
                  <p className="mt-1 text-sm text-amber-600">
                    تأخير {lastResult.lateMinutes} دقيقة
                  </p>
                )}
              </div>

              {/* Simulated parent notification */}
              {showNotification && lastResult.scanType === "check_in" && (
                <div className="flex items-start gap-2 rounded-xl border border-gold/30 bg-gold/5 p-3 animate-fade-in">
                  <Bell className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-medium text-navy">إشعار للأهل</p>
                    <p className="text-sm text-gray-600">
                      تم تسجيل دخول {selectedStudent.name.split(" ")[0]} الساعة{" "}
                      {lastResult.timeShort}
                    </p>
                  </div>
                </div>
              )}

              <Button variant="outline" size="sm" className="w-full" onClick={resetScan}>
                <RotateCcw className="h-4 w-4" />
                مسح بصمة جديدة
              </Button>
            </div>
          )}

          {/* Recent scans log */}
          {history.length > 0 && phase !== "success" && (
            <div>
              <p className="mb-2 text-xs font-medium text-gray-400">آخر العمليات</p>
              <div className="space-y-1.5">
                {history.slice(0, 3).map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-navy">{record.student.name.split(" ")[0]}</span>
                    <span className="text-gray-400">
                      {record.result.scanType === "check_in" ? "دخول" : "خروج"} — {record.result.timeShort}
                    </span>
                    <StatusBadge status={record.result.status} className="!text-[10px]" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
