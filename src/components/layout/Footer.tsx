import Image from "next/image";

/** Site footer with branding */
export default function Footer() {
  return (
    <footer className="gradient-navy text-white">
      <div className="container-app section-padding !py-10">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-right">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="EduPrint" width={48} height={48} className="rounded-xl" />
            <div>
              <p className="text-lg font-bold">
                Edu<span className="text-gold">Print</span>
              </p>
              <p className="text-sm text-white/70">نظام حضور ذكي للمدارس</p>
            </div>
          </div>
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} EduPrint — منصة متكاملة لإدارة الحضور المدرسي
          </p>
        </div>
      </div>
    </footer>
  );
}
