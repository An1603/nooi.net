"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Sparkles, CheckCircle, Lock, TrendingUp, BookOpen, Award } from "lucide-react";
import { springSoft } from "@/lib/motion";

const LEVELS = [
  { level: 1, name: "Member", role: "Thành viên", nRequired: 0, desc: "Bắt đầu hành trình chuyển hóa", icon: "🌰", color: "text-gray-400", bg: "bg-gray-500/10" },
  { level: 2, name: "Seeker", role: "Người tìm kiếm", nRequired: 100, desc: "Đặt câu hỏi, khám phá bản thân", icon: "🌱", color: "text-amber-400", bg: "bg-amber-500/10" },
  { level: 3, name: "Grower", role: "Người phát triển", nRequired: 300, desc: "Xây thực hành, chuyển hóa mỗi ngày", icon: "🌿", color: "text-green-400", bg: "bg-green-500/10" },
  { level: 4, name: "Giver", role: "Người cho đi", nRequired: 700, desc: "Cho đi, phụng sự, lan tỏa", icon: "🌳", color: "text-rose-400", bg: "bg-rose-500/10" },
  { level: 5, name: "Guider", role: "Người dẫn đường", nRequired: 1200, desc: "Dẫn dắt nhóm, chia sẻ kinh nghiệm", icon: "🌲", color: "text-blue-400", bg: "bg-blue-500/10" },
  { level: 6, name: "Mentor", role: "Người nuôi dưỡng", nRequired: 2200, desc: "Cố vấn chuyên sâu, nuôi dưỡng người khác", icon: "🌳", color: "text-purple-400", bg: "bg-purple-500/10" },
  { level: 7, name: "Master", role: "Người kiến tạo", nRequired: 3500, desc: "Kiến tạo hệ sinh thái, truyền thừa", icon: "👑", color: "text-yellow-400", bg: "bg-yellow-500/10" },
];

const N_RULES = [
  { action: "Viết nhật ký", n: 10, icon: BookOpen },
  { action: "Quiz đúng", n: 5, icon: Sparkles },
  { action: "Thực hành", n: 5, icon: Award },
  { action: "Game thắng", n: 3, icon: Sparkles },
  { action: "Streak check-in", n: 3, icon: TrendingUp },
];

interface Props {
  currentN: number;
  currentLevel: number;
  currentLevelName: string;
  trigger: React.ReactNode;
}

export function LevelInfoModal({ currentN, currentLevel, currentLevelName, trigger }: Props) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Trigger */}
      <div onClick={() => setOpen(true)} className="cursor-pointer">
        {trigger}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div
              className="w-full max-w-lg bg-[#111] border border-border rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.18 } }}
              transition={reduce ? { duration: 0.15 } : springSoft}
            >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
              <div>
                <h2 className="text-base font-bold">Hệ thống cấp bậc NOOI</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Bạn đang ở <span className="text-primary font-medium">{currentLevelName}</span> — {currentN} N
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground p-1">
                <X className="size-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Level ladder */}
              <div className="space-y-2">
                {[...LEVELS].reverse().map((lvl, i) => {
                  const unlocked = currentN >= lvl.nRequired;
                  const isCurrent = currentLevel === lvl.level;

                  return (
                    <div
                      key={lvl.level}
                      className={`relative rounded-xl border p-4 transition-all ${
                        isCurrent
                          ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20"
                          : unlocked
                          ? "border-border/50 bg-white/[0.02]"
                          : "border-border/30 bg-white/[0.01] opacity-50"
                      }`}
                    >
                      {/* Connector line */}
                      {i < LEVELS.length - 1 && (
                        <div className={`absolute left-7 top-14 w-0.5 h-4 ${unlocked ? "bg-primary/30" : "bg-border/30"}`} />
                      )}

                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className={`size-12 rounded-full ${lvl.bg} flex items-center justify-center text-lg shrink-0`}>
                          {unlocked ? <CheckCircle className={`size-5 ${lvl.color}`} /> : <Lock className="size-4 text-muted-foreground/50" />}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-muted/30 text-muted-foreground">Lv.{lvl.level}</span>
                            <span className={`text-sm font-bold ${isCurrent ? "text-primary" : unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                              {lvl.icon} {lvl.name}
                            </span>
                            <span className="text-[11px] text-muted-foreground">— {lvl.role}</span>
                            {isCurrent && <span className="text-[11px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">Hiện tại</span>}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{lvl.desc}</p>
                          <div className="flex items-center gap-3 mt-1.5 text-[11px] text-muted-foreground">
                            <span>Cần {lvl.nRequired} N</span>
                          </div>

                          {/* Progress bar cho level hiện tại */}
                          {isCurrent && currentN < 3500 && (
                            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all"
                                style={{
                                  width: `${Math.min(100, (currentN / 3500) * 100)}%`,
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* N Rules */}
              <div className="rounded-xl border border-border/50 bg-[#0d0d0d] p-4">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Cách kiếm N (NOOI)</h3>
                <div className="grid grid-cols-2 gap-2">
                  {N_RULES.map((rule) => {
                    const Icon = rule.icon;
                    return (
                      <div key={rule.action} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                        <Icon className="size-3.5 text-primary shrink-0" />
                        <span className="text-[11px] text-muted-foreground flex-1">{rule.action}</span>
                        <span className="text-xs font-bold text-primary">+{rule.n}N</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Perks */}
              <div className="rounded-xl border border-border/50 bg-[#0d0d0d] p-4">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Mở khóa theo cấp</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono">🌱 Seeker</span>
                    <span className="text-muted-foreground">Mở khóa bộ thẻ cấp 1-2</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono">🌳 Giver</span>
                    <span className="text-muted-foreground">Tham gia nhóm học tập, tặng quà cho bạn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono">🌲 Guider</span>
                    <span className="text-muted-foreground">Tạo nhóm riêng, dẫn dắt người mới</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 font-mono">🌳 Mentor</span>
                    <span className="text-muted-foreground">Tổ chức lớp Live, cố vấn chuyên sâu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 font-mono">👑 Master</span>
                    <span className="text-muted-foreground">Toàn quyền kiến tạo, truyền thừa, điều hành</span>
                  </div>
                </div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
