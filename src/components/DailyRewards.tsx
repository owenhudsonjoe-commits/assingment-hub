import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Check, Lock, Flame, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const REWARDS = [
  { day: 1, reward: 50,  icon: "🎁" },
  { day: 2, reward: 75,  icon: "⭐" },
  { day: 3, reward: 100, icon: "💎" },
  { day: 4, reward: 150, icon: "🔥" },
  { day: 5, reward: 200, icon: "🚀" },
  { day: 6, reward: 300, icon: "👑" },
  { day: 7, reward: 500, icon: "💰", special: true },
];

const LS_LAST_CLAIM = "assignearn_daily_last_claim";
const LS_STREAK     = "assignearn_daily_streak";

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}
function isYesterday(date: Date) {
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return isSameDay(date, y);
}

export const DailyRewards = () => {
  const { user, profile, refreshProfile } = useAuth();

  const [streak, setStreak] = useState(0);
  const [claimedToday, setClaimedToday] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Hours/mins until midnight
  const now      = new Date();
  const midnight = new Date(); midnight.setHours(24, 0, 0, 0);
  const diffMs   = midnight.getTime() - now.getTime();
  const hoursLeft = Math.floor(diffMs / 3600000);
  const minsLeft  = Math.floor((diffMs % 3600000) / 60000);

  useEffect(() => {
    const lastStr   = localStorage.getItem(LS_LAST_CLAIM);
    const savedStreak = parseInt(localStorage.getItem(LS_STREAK) || "0");

    if (!lastStr) { setStreak(0); return; }

    const last = new Date(lastStr);
    const today = new Date();

    if (isSameDay(last, today)) {
      setClaimedToday(true);
      setStreak(savedStreak);
    } else if (isYesterday(last)) {
      setStreak(savedStreak);
    } else {
      // Streak broken
      setStreak(0);
      localStorage.setItem(LS_STREAK, "0");
    }
  }, []);

  const currentDay  = Math.min(streak + 1, 7);
  const todayReward = REWARDS[Math.min(streak, 6)];

  const handleClaim = async () => {
    if (!user || !profile || loading) return;

    setLoading(true);
    try {
      const newBalance = Number(profile.balance || 0) + todayReward.reward;

      const { error } = await supabase
        .from("profiles")
        .update({ balance: newBalance })
        .eq("user_id", user.id);

      if (error) throw error;

      // Persist streak
      const newStreak = streak >= 7 ? 1 : streak + 1;
      localStorage.setItem(LS_LAST_CLAIM, new Date().toISOString());
      localStorage.setItem(LS_STREAK, String(newStreak));

      setStreak(newStreak);
      setClaimedToday(true);
      setShowCelebration(true);
      await refreshProfile();

      toast.success(`🎁 Rs ${todayReward.reward} added to your balance!`, {
        description: `Day ${currentDay} streak! New balance: Rs ${newBalance.toLocaleString()}`,
      });

      setTimeout(() => setShowCelebration(false), 2500);
    } catch {
      toast.error("Failed to claim reward. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-6 border border-primary/20 overflow-hidden relative">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-2 bg-gradient-to-br from-primary to-primary/60 rounded-xl"
          >
            <Gift className="h-6 w-6 text-primary-foreground" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold">Daily Login Reward</h3>
            <p className="text-xs text-muted-foreground">Come back every day to earn more!</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 px-3 py-1.5 rounded-full">
          <Flame className="h-4 w-4 text-orange-400" />
          <span className="text-sm font-bold text-orange-400">{streak} day streak</span>
        </div>
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {REWARDS.map((item, index) => {
          const dayNum    = index + 1;
          const isClaimed = dayNum < currentDay || (dayNum === currentDay && claimedToday);
          const isCurrent = dayNum === currentDay && !claimedToday;

          return (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`relative rounded-xl p-2 text-center transition-all ${
                isClaimed
                  ? "bg-green-500/20 border border-green-500/40"
                  : isCurrent
                  ? "bg-primary/20 border-2 border-primary shadow-lg shadow-primary/20"
                  : "bg-muted/20 border border-border/40"
              } ${item.special ? "ring-2 ring-yellow-500/60" : ""}`}
            >
              {item.special && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-yellow-500 text-background text-[9px] font-bold rounded whitespace-nowrap">
                  MEGA
                </div>
              )}
              {isCurrent && (
                <motion.div
                  className="absolute inset-0 rounded-xl bg-primary/10"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              <div className="text-lg mb-0.5">{item.icon}</div>
              <p className="text-[10px] font-medium text-muted-foreground">Day {item.day}</p>
              <p className={`text-xs font-bold ${
                isClaimed ? "text-green-400" : isCurrent ? "text-primary" : "text-muted-foreground"
              }`}>
                Rs {item.reward}
              </p>
              {isClaimed && (
                <div className="absolute top-1 right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="h-2.5 w-2.5 text-white" />
                </div>
              )}
              {!isClaimed && !isCurrent && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/30 rounded-xl">
                  <Lock className="h-3.5 w-3.5 text-muted-foreground/60" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">7-Day streak total:</p>
          <p className="text-lg font-bold text-primary flex items-center gap-1">
            <Star className="h-4 w-4" /> Rs 1,375
          </p>
        </div>

        {claimedToday ? (
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Next reward in</p>
            <p className="text-sm font-bold text-primary">{hoursLeft}h {minsLeft}m</p>
          </div>
        ) : (
          <Button onClick={handleClaim} disabled={loading || !user} className="btn-glow gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Gift className="h-4 w-4" />}
            {loading ? "Claiming..." : `Claim Day ${currentDay} — Rs ${todayReward.reward}`}
          </Button>
        )}
      </div>

      {/* Celebration burst */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="text-6xl">🎉</div>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-primary"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i * 45 * Math.PI) / 180) * 80,
                  y: Math.sin((i * 45 * Math.PI) / 180) * 80,
                  opacity: 0,
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
