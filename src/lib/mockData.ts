// Mock data for EduPrint demo — no backend required

export type AttendanceStatus = "present" | "late" | "absent" | "early_leave";

export interface Student {
  id: string;
  name: string;
  class: string;
  avatar: string;
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
  lateCount: number;
  absentCount: number;
  attendancePercent: number;
  points: number;
}

export interface ClassStats {
  name: string;
  total: number;
  present: number;
  absent: number;
  late: number;
  percentage: number;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
}

export interface LeaderboardStudent {
  rank: number;
  name: string;
  class: string;
  attendancePercent: number;
  points: number;
  avatar: string;
}

export const parentStudent: Student = {
  id: "1",
  name: "أحمد محمد العلي",
  class: "الصف الثالث / أ",
  avatar: "أ",
  status: "present",
  checkIn: "08:03",
  checkOut: "14:15",
  lateCount: 2,
  absentCount: 1,
  attendancePercent: 94,
  points: 850,
};

export const parentNotifications: Notification[] = [
  { id: "1", message: "تم تسجيل دخول أحمد الساعة 08:03", time: "08:03", read: false },
  { id: "2", message: "تم تسجيل خروج أحمد الساعة 14:15", time: "14:15", read: true },
  { id: "3", message: "تذكير: غداً اختبار الرياضيات", time: "أمس", read: true },
];

export const classStudents: Student[] = [
  { id: "1", name: "أحمد محمد العلي", class: "الصف الثالث / أ", avatar: "أ", status: "present", checkIn: "07:55", lateCount: 2, absentCount: 1, attendancePercent: 94, points: 850 },
  { id: "2", name: "سارة خالد الحربي", class: "الصف الثالث / أ", avatar: "س", status: "present", checkIn: "07:50", lateCount: 0, absentCount: 0, attendancePercent: 100, points: 920 },
  { id: "3", name: "عمر عبدالله الشمري", class: "الصف الثالث / أ", avatar: "ع", status: "late", checkIn: "08:12", lateCount: 5, absentCount: 2, attendancePercent: 88, points: 720 },
  { id: "4", name: "نورة فهد القحطاني", class: "الصف الثالث / أ", avatar: "ن", status: "present", checkIn: "07:58", lateCount: 1, absentCount: 0, attendancePercent: 97, points: 890 },
  { id: "5", name: "يوسف إبراهيم الدوسري", class: "الصف الثالث / أ", avatar: "ي", status: "absent", lateCount: 3, absentCount: 4, attendancePercent: 82, points: 650 },
  { id: "6", name: "ريم سلطان العتيبي", class: "الصف الثالث / أ", avatar: "ر", status: "present", checkIn: "07:52", lateCount: 0, absentCount: 1, attendancePercent: 96, points: 880 },
  { id: "7", name: "فهد ناصر المطيري", class: "الصف الثالث / أ", avatar: "ف", status: "early_leave", checkIn: "07:55", checkOut: "11:30", lateCount: 1, absentCount: 0, attendancePercent: 95, points: 800 },
  { id: "8", name: "لمى حسن الزهراني", class: "الصف الثالث / أ", avatar: "ل", status: "present", checkIn: "07:48", lateCount: 0, absentCount: 0, attendancePercent: 100, points: 950 },
];

export const schoolStats = {
  totalStudents: 1240,
  presentToday: 1156,
  absentToday: 62,
  lateToday: 22,
  overallPercentage: 93.2,
};

export const classComparison: ClassStats[] = [
  { name: "الصف الأول / أ", total: 32, present: 31, absent: 1, late: 0, percentage: 96.9 },
  { name: "الصف الأول / ب", total: 30, present: 28, absent: 2, late: 0, percentage: 93.3 },
  { name: "الصف الثاني / أ", total: 31, present: 29, absent: 1, late: 1, percentage: 93.5 },
  { name: "الصف الثاني / ب", total: 29, present: 27, absent: 2, late: 0, percentage: 93.1 },
  { name: "الصف الثالث / أ", total: 28, present: 26, absent: 1, late: 1, percentage: 92.9 },
  { name: "الصف الثالث / ب", total: 30, present: 28, absent: 1, late: 1, percentage: 93.3 },
  { name: "الصف الرابع / أ", total: 27, present: 25, absent: 1, late: 1, percentage: 92.6 },
  { name: "الصف الخامس / أ", total: 26, present: 24, absent: 1, late: 1, percentage: 92.3 },
];

export const topCommittedClass = "الصف الأول / أ";
export const topCommittedStudents = [
  { name: "سارة خالد الحربي", class: "الصف الثالث / أ", percent: 100 },
  { name: "لمى حسن الزahrاني", class: "الصف الثالث / أ", percent: 100 },
  { name: "محمد علي الغامدي", class: "الصف الأول / أ", percent: 100 },
];

export const emergencyStats = { insideSchool: 1178, absent: 62, unconfirmed: 14 };

export const unconfirmedStudents = [
  { id: "1", name: "يوسف إبراهيم الدوسري", class: "الصف الثالث / أ", lastSeen: "07:55" },
  { id: "2", name: "خالد سعد العنزي", class: "الصف الرابع / ب", lastSeen: "08:00" },
  { id: "3", name: "مريم أحمد السبيعي", class: "الصف الثاني / أ", lastSeen: "07:58" },
  { id: "4", name: "عبدالرحمن فهد الحارثي", class: "الصف الخامس / أ", lastSeen: "08:05" },
  { id: "5", name: "هند محمد الشهري", class: "الصف الأول / ب", lastSeen: "07:50" },
];

export const leaderboardByClass: Record<string, LeaderboardStudent[]> = {
  "الصف الأول / أ": [
    { rank: 1, name: "محمد علي الغامدي", class: "الصف الأول / أ", attendancePercent: 100, points: 980, avatar: "م" },
    { rank: 2, name: "فاطمة سعد القرني", class: "الصف الأول / أ", attendancePercent: 98, points: 920, avatar: "ف" },
    { rank: 3, name: "عبدالله ناصر البلوي", class: "الصف الأول / أ", attendancePercent: 97, points: 890, avatar: "ع" },
  ],
  "الصف الثالث / أ": [
    { rank: 1, name: "سارة خالد الحربي", class: "الصف الثالث / أ", attendancePercent: 100, points: 920, avatar: "س" },
    { rank: 2, name: "لمى حسن الزهراني", class: "الصف الثالث / أ", attendancePercent: 100, points: 950, avatar: "ل" },
    { rank: 3, name: "نورة فهد القحطاني", class: "الصف الثالث / أ", attendancePercent: 97, points: 890, avatar: "ن" },
  ],
};

export const demoAttendance = {
  studentName: "أحمد محمد العلي",
  time: "08:03:24",
  status: "late" as AttendanceStatus,
  lateMinutes: 3,
};

export const statusLabels: Record<AttendanceStatus, string> = {
  present: "حاضر",
  late: "متأخر",
  absent: "غائب",
  early_leave: "خرج مبكرًا",
};

export const statusColors: Record<AttendanceStatus, string> = {
  present: "bg-emerald-100 text-emerald-700 border-emerald-200",
  late: "bg-amber-100 text-amber-700 border-amber-200",
  absent: "bg-red-100 text-red-700 border-red-200",
  early_leave: "bg-orange-100 text-orange-700 border-orange-200",
};

export const features = [
  { title: "حضور وغياب ذكي", description: "تسجيل فوري بالبصمة مع حساب التأخير بالدقيقة", icon: "Fingerprint" },
  { title: "متابعة مباشرة للأهل", description: "إشعارات لحظية عند دخول وخروج الطالب", icon: "Bell" },
  { title: "لوحة تحكم للمعلمين", description: "متابعة صفك وحالة كل طالب في الوقت الفعلي", icon: "Users" },
  { title: "لوحة تحكم للمدير", description: "تحليلات شاملة ومقارنة بين الصفوف", icon: "BarChart3" },
  { title: "نظام طوارئ وإخلاء", description: "تتبع الطلاب أثناء حالات الطوارئ والإخلاء", icon: "AlertTriangle" },
  { title: "نظام تحفيز وجوائز", description: "نقاط وشهادات ولوحة شرف للطلاب الملتزمين", icon: "Trophy" },
  { title: "تقارير أسبوعية وشهرية", description: "تقارير تفصيلية قابلة للتصدير", icon: "FileText" },
  { title: "حماية وخصوصية البيانات", description: "تشفير البيانات البيومترية بأمان", icon: "Shield" },
];

export const heroFeatures = [
  { title: "حضور بالبصمة", icon: "Fingerprint" },
  { title: "إشعارات فورية", icon: "Bell" },
  { title: "تقارير ذكية", icon: "BarChart3" },
  { title: "نظام طوارئ", icon: "AlertTriangle" },
  { title: "لوحة شرف", icon: "Trophy" },
];

export const demoFlowSteps = [
  { step: 1, title: "طالب يضع البصمة", icon: "Fingerprint", description: "تسجيل سريع خلال ثوانٍ" },
  { step: 2, title: "يتم تسجيل الحضور", icon: "CheckCircle", description: "حساب التأخير تلقائياً" },
  { step: 3, title: "إشعار للأهل", icon: "Smartphone", description: "تنبيه فوري على الجوال" },
  { step: 4, title: "تحديث لوحة المعلم", icon: "Users", description: "حالة الصف مباشرة" },
  { step: 5, title: "تحديث لوحة المدير", icon: "LayoutDashboard", description: "إحصائيات المدرسة" },
];
