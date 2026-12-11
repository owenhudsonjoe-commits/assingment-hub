import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Crown, Check, Lock, Zap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

// Days shown in the weekly view (decorative progress display)
const WEEKLY_DAYS = [
  { day: "Mon", reward: 200, icon: "⚡" },
  { day: "Tue", reward: 300, icon: "🌟" },
  { day: "Wed", reward: 400, icon: "💎" },
  { day: "Thu", reward: 500, icon: "🔥" },
  { day: "Fri", reward: 600, icon: "🚀" },
  { day: "Sat", reward: 800, icon: "👑" },
  { day: "Sun", reward: 1000, icon: "💰", special: true },
];

// One claimable milestone per week — the highest the user qualifies for
const MILESTONES = [
  { days: 3, bonus: 500,  label: "3-Day Bonus",       icon: "🥉" },
  { days: 7, bonus: 2000, label: "Weekly Jackpot 🎰", icon: "🏆" },
];

const LS_WEEKLY_WEEK_KEY  = "assignearn_weekly_week";   // ISO week string e.g. "2026-W29"
const LS_WEEKLY_DAYS_COUNT = "assignearn_weekly_days";   // number of daily rewards claimed this week
const LS_WEEKLY_CLAIMED   = "assignearn_weekly_claimed"; // "true" | "false"
const LS_DAILY_STREAK     = "assignearn_daily_streak";
const LS_DAILY_LAST_CLAIM = "assignearn_daily_last_claim";

function getISOWeek(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

export const WeeklyBonus = () => {
  const { user, profile, refreshProfile } = useAuth();

  const [daysThisWeek, setDaysThisWeek] = useState(0);
  const [bonusClaimed, setBonusClaimed]  = useState(false);
  const [loading, setLoading]            = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const currentWeek = getISOWeek(new Date());

  useEffect(() => {
    const savedWeek  = localStorage.getItem(LS_WEEKLY_WEEK_KEY);
    const savedDays  = parseInt(localStorage.getItem(LS_WEEKLY_DAYS_COUNT) || "0");
    const claimed    = localStorage.getItem(LS_WEEKLY_CLAIMED) === "true";

    if (savedWeek !== currentWeek) {
      // New week — reset
      localStorage.setItem(LS_WEEKLY_WEEK_KEY, currentWeek);
      localStorage.setItem(LS_WEEKLY_DAYS_COUNT, "0");
      localStorage.setItem(LS_WEEKLY_CLAIMED, "false");
      setDaysThisWeek(0);
      setBonusClaimed(false);
      return;
    }

    // Sync from daily streak: if user claimed today count it
    const streak    = parseInt(localStorage.getItem(LS_DAILY_STREAK) || "0");
    const lastClaim = localStorage.getItem(LS_DAILY_LAST_CLAIM);

    // Days this week = min(streak, 7) capped — approximate from streak
    const weekDays = Math.min(streak, 7);
    const best = Math.max(savedDays, weekDays);

    if (best !== savedDays) {
      localStorage.setItem(LS_WEEKLY_DAYS_COUNT, String(best));
    }

    setDaysThisWeek(best);
    setBonusClaimed(claimed);

    // Suppress unused warning
    void lastClaim;
  }, [currentWeek]);

  // Days left in current week (Mon-Sun)
  const today      = new Date();
  const dayOfWeek  = today.getDay() || 7; // 1=Mon … 7=Sun
  const daysLeft   = 7 - dayOfWeek;

  const progressPct = Math.min((daysThisWeek / 7) * 100, 100);

  // Best milestone the user qualifies for
  const qualifiedMilestone = [...MILESTONES]
    .reverse()
    .find(m => daysThisWeek >= m.days);

  const handleClaimBonus = async () => {
    if (!user || !profile || !qualifiedMilestone || loading || bonusClaimed) return;

    setLoading(true);
    try {
      const amount     = qualifiedMilestone.bonus;
      const newBalance = Number(profile.balance || 0) + amount;

      const { error } = await supabase
        .from("profiles")
        .update({ balance: newBalance })
        .eq("user_id", user.id);

      if (error) throw error;

      localStorage.setItem(LS_WEEKLY_CLAIMED, "true");
      setBonusClaimed(true);
      setShowCelebration(true);
      await refreshProfile();

      toast.success(`🏆 Rs ${amount} Weekly Bonus added to your balance!`, {
        description: `New balance: Rs ${newBalance.toLocaleString()}`,
      });

      setTimeout(() => setShowCelebration(false), 3000);
    } catch {
      toast.error("Failed to claim bonus. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-6 border border-yellow-500/20 overflow-hidden relative">
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-2 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl"
          >
            <Trophy className="h-6 w-6 text-black" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold">Weekly Bonus</h3>
            <p className="text-xs text-muted-foreground">Login daily to unlock bigger bonuses</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Week resets in</p>
          <p className="text-sm font-bold text-yellow-400">{daysLeft}d left</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>{daysThisWeek}/7 days claimed this week</span>
          <span className="text-yellow-400 font-medium">Max bonus: Rs 2,000</span>
        </div>
        <div className="relative">
          <Progress value={progressPct} className="h-3 bg-muted/30" />
          {MILESTONES.map(m => (
            <div
              key={m.days}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              style={{ left: `${(m.days / 7) * 100}%` }}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                daysThisWeek >= m.days
                  ? "bg-yellow-500 border-yellow-400"
                  : "bg-muted border-border"
              }`}>
                <Crown className="h-2 w-2 text-black" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[10px]">
          {MILESTONES.map(m => (
            <div key={m.days} className="text-yellow-400/70 text-center"
              style={{ width: `${(m.days / 7) * 100}%`, textAlign: "right" }}>
              {m.days}-day
            </div>
          ))}
        </div>
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1.5 mb-5">
        {WEEKLY_DAYS.map((item, index) => {
          const isClaimed = index < daysThisWeek;
          return (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl p-2 text-center relative ${
                isClaimed
                  ? "bg-yellow-500/20 border border-yellow-500/40"
                  : "bg-muted/20 border border-border/40"
              } ${item.special ? "ring-1 ring-yellow-400/60" : ""}`}
            >
              {item.special && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-1 py-0.5 bg-yellow-500 text-background text-[8px] font-bold rounded">
                  MAX
                </div>
              )}
              <div className="text-base">{item.icon}</div>
              <p className="text-[10px] text-muted-foreground">{item.day}</p>
              <p className={`text-[11px] font-bold ${isClaimed ? "text-yellow-400" : "text-muted-foreground"}`}>
                Rs {item.reward}
              </p>
              {isClaimed ? (
                <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Check className="h-2 w-2 text-black" />
                </div>
              ) : (
                <Lock className="h-2.5 w-2.5 text-muted-foreground/50 mx-auto mt-0.5" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Milestone claim — one per week */}
      <div className="space-y-2">
        {MILESTONES.map(m => {
          const unlocked  = daysThisWeek >= m.days;
          const claimable = unlocked && !bonusClaimed;
          const missed    = bonusClaimed && qualifiedMilestone && qualifiedMilestone.days < m.days && !unlocked;

          return (
            <div
              key={m.days}
              className={`flex items-center justify-between rounded-xl p-3 border transition-colors ${
                unlocked
                  ? "bg-yellow-500/10 border-yellow-500/30"
                  : "bg-muted/10 border-border/30"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{m.icon}</span>
                <div>
                  <p className={`text-sm font-semibold ${unlocked ? "text-yellow-300" : "text-muted-foreground"}`}>
                    {m.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Login {m.days} days this week
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${unlocked ? "text-yellow-400" : "text-muted-foreground"}`}>
                  Rs {m.bonus}
                </span>
                {bonusClaimed ? (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full flex items-center gap-1">
                    <Check className="h-3 w-3" /> Claimed
                  </span>
                ) : claimable ? (
                  <Button
                    size="sm"
                    onClick={handleClaimBonus}
                    disabled={loading}
                    className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs h-7 px-3 gap-1"
                  >
                    {loading
                      ? <Loader2 className="h-3 w-3 animate-spin" />
                      : <Zap className="h-3 w-3" />
                    }
                    Claim!
                  </Button>
                ) : (
                  <span className="text-xs bg-muted/30 text-muted-foreground px-2 py-1 rounded-full">
                    {m.days - daysThisWeek}d left
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* One-per-week note */}
      {bonusClaimed && (
        <p className="text-center text-xs text-muted-foreground mt-3">
          ✅ Weekly bonus claimed! Come back next week for more.
        </p>
      )}

      {/* Celebration overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none flex items-center justify-center bg-black/20 rounded-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ duration: 0.5 }}
              className="text-6xl"
            >
              🏆
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
