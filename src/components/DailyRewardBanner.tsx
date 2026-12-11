import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X, Clock, Flame, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const LS_LAST_CLAIM = "assignearn_daily_last_claim";
const LS_STREAK = "assignearn_daily_streak";
const LS_BANNER_DISMISSED = "assignearn_banner_dismissed_date";
const TWENTY_FOUR_H = 24 * 60 * 60 * 1000;

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export const DailyRewardBanner = () => {
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false); // true = claimable now
  const [timeLeft, setTimeLeft] = useState(""); // countdown when not ready
  const [streak, setStreak] = useState(0);
  const [nextReward, setNextReward] = useState(50);

  const REWARDS = [50, 75, 100, 150, 200, 300, 500];

  useEffect(() => {
    const lastClaimStr = localStorage.getItem(LS_LAST_CLAIM);
    const savedStreak = parseInt(localStorage.getItem(LS_STREAK) || "0");
    const dismissedStr = localStorage.getItem(LS_BANNER_DISMISSED);

    setStreak(savedStreak);
    setNextReward(REWARDS[Math.min(savedStreak, 6)]);

    const now = new Date();

    // If user dismissed the banner today, don't re-show until tomorrow
    if (dismissedStr) {
      const dismissedDate = new Date(dismissedStr);
      if (isSameDay(dismissedDate, now)) {
        setVisible(false);
        return;
      }
    }

    if (!lastClaimStr) {
      // Never claimed — always show as ready
      setReady(true);
      setVisible(true);
      return;
    }

    const lastClaim = new Date(lastClaimStr);
    const elapsed = now.getTime() - lastClaim.getTime();

    if (elapsed >= TWENTY_FOUR_H) {
      setReady(true);
      setVisible(true);
    } else {
      // Show a "coming soon" variant with countdown
      setReady(false);
      setVisible(true);
    }
  }, []);

  // Live countdown when reward is not yet ready
  useEffect(() => {
    if (!visible || ready) return;

    const tick = () => {
      const lastClaimStr = localStorage.getItem(LS_LAST_CLAIM);
      if (!lastClaimStr) return;
      const lastClaim = new Date(lastClaimStr);
      const diff = lastClaim.getTime() + TWENTY_FOUR_H - Date.now();
      if (diff <= 0) {
        setReady(true);
        setTimeLeft("");
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${h}h ${m}m ${s}s`);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [visible, ready]);

  const handleDismiss = () => {
    localStorage.setItem(LS_BANNER_DISMISSED, new Date().toISOString());
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="relative overflow-hidden"
        >
          {ready ? (
            /* ── READY TO CLAIM ─────────────────────────── */
            <div className="relative rounded-2xl border-2 border-primary/60 bg-gradient-to-r from-primary/15 via-primary/10 to-transparent p-4 sm:p-5">
              {/* Animated shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent rounded-2xl"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
              />

              {/* Pulsing border glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-primary/40"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />

              <div className="relative flex items-center gap-4">
                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/30"
                >
                  <Gift className="h-6 w-6 text-primary-foreground" />
                </motion.div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-base text-foreground">
                      🎁 Daily Reward Ready!
                    </p>
                    {streak > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs bg-orange-500/15 border border-orange-500/30 text-orange-400 px-2 py-0.5 rounded-full font-medium">
                        <Flame className="h-3 w-3" />
                        {streak}-day streak
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Claim your <span className="text-primary font-semibold">Rs {nextReward}</span> reward now — don't break your streak!
                  </p>
                </div>

                {/* CTA */}
                <div className="shrink-0 flex items-center gap-2">
                  <Link to="/rewards">
                    <Button size="sm" className="btn-glow gap-1.5 whitespace-nowrap">
                      Claim Rs {nextReward}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                  <button
                    onClick={handleDismiss}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ── COUNTDOWN — not yet ready ──────────────── */
            <div className="relative rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 sm:p-5">
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-muted/40 border border-border flex items-center justify-center">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">Daily Reward</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Next reward (<span className="text-primary font-medium">Rs {nextReward}</span>) available in{" "}
                    <span className="font-mono text-primary">{timeLeft}</span>
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <Link to="/rewards">
                    <Button size="sm" variant="outline" className="gap-1.5 text-xs whitespace-nowrap">
                      View Rewards
                    </Button>
                  </Link>
                  <button
                    onClick={handleDismiss}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
