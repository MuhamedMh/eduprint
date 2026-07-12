"use client";

import { useState } from "react";
import { Award, Medal, Star, Trophy, Gift, FileBadge } from "lucide-react";
import Card from "@/components/ui/Card";
import { leaderboardByClass } from "@/lib/mockData";

const rankLabels = ["المركز الأول", "المركز الثاني", "المركز الثالث"];
const rankStyles = [
  "border-gold bg-gradient-to-b from-gold/20 to-gold/5 ring-2 ring-gold/40",
  "border-gray-300 bg-gradient-to-b from-gray-100 to-gray-50",
  "border-amber-600/30 bg-gradient-to-b from-amber-50 to-white",
];
const rankIcons = [Trophy, Medal, Award];

/** Rewards and honor board leaderboard */
export default function RewardsLeaderboard() {
  const classes = Object.keys(leaderboardByClass);
  const [activeClass, setActiveClass] = useState(classes[0]);
  const leaders = leaderboardByClass[activeClass];

  return (
    <section id="rewards" className="section-padding bg-white">
      <div className="container-app">
        <div className="mb-8 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold-600">
            <Trophy className="h-4 w-4" />
            نظام التحفيز
          </div>
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">لوحة الشرف</h2>
          <p className="mt-2 text-gray-600">أفضل 3 طلاب التزامًا في كل صف — نقاط وشهادات وجوائز</p>
        </div>

        {/* Class tabs */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {classes.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setActiveClass(cls)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeClass === cls ? "bg-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Top 3 cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {leaders.map((student, i) => {
            const RankIcon = rankIcons[i];
            return (
              <Card
                key={student.name}
                className={`relative overflow-hidden border-2 text-center ${rankStyles[i]}`}
              >
                <RankIcon className={`mx-auto h-8 w-8 ${i === 0 ? "text-gold" : i === 1 ? "text-gray-400" : "text-amber-600"}`} />
                <p className="mt-2 text-xs font-medium text-gray-500">{rankLabels[i]}</p>
                <div className="mx-auto mt-3 flex h-16 w-16 items-center justify-center rounded-full gradient-navy text-2xl font-bold text-white">
                  {student.avatar}
                </div>
                <h3 className="mt-3 font-bold text-navy">{student.name}</h3>
                <div className="mt-3 flex justify-center gap-4 text-sm">
                  <div>
                    <p className="font-bold text-emerald-600">{student.attendancePercent}%</p>
                    <p className="text-xs text-gray-400">حضور</p>
                  </div>
                  <div>
                    <p className="font-bold text-gold">{student.points}</p>
                    <p className="text-xs text-gray-400">نقطة</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Rewards info cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: Star, title: "نظام النقاط", desc: "نقاط يومية للالتزام بالحضور والانضباط" },
            { icon: FileBadge, title: "الشهادات", desc: "شهادات تقدير للطلاب المتميزين شهرياً" },
            { icon: Gift, title: "الجوائز", desc: "مكافآت وحوافز للطلاب الأكثر التزاماً" },
          ].map((item) => (
            <Card key={item.title} hover className="text-center">
              <item.icon className="mx-auto h-8 w-8 text-gold" />
              <h4 className="mt-3 font-bold text-navy">{item.title}</h4>
              <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
