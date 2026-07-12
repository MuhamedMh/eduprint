import Hero from "@/components/sections/Hero";
import SmartAttendance from "@/components/sections/SmartAttendance";
import ParentDashboard from "@/components/sections/ParentDashboard";
import TeacherDashboard from "@/components/sections/TeacherDashboard";
import PrincipalDashboard from "@/components/sections/PrincipalDashboard";
import EmergencyMode from "@/components/sections/EmergencyMode";
import RewardsLeaderboard from "@/components/sections/RewardsLeaderboard";
import Features from "@/components/sections/Features";
import DemoFlow from "@/components/sections/DemoFlow";

/** Main landing page — all EduPrint demo sections */
export default function Home() {
  return (
    <>
      <Hero />
      <SmartAttendance />
      <DemoFlow />
      <ParentDashboard />
      <TeacherDashboard />
      <PrincipalDashboard />
      <EmergencyMode />
      <RewardsLeaderboard />
      <Features />
    </>
  );
}
