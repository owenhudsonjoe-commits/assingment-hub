import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Star, TrendingUp, Crown, Flame, ArrowRight,
  X, CheckCircle2, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LS_KEY = "assignearn_superduper_popup_shown";

const FEATURES = [
  { icon: "📄", text: "5–7 assignment pages per day" },
  { icon: "💰", text: "Earn Rs 1,700 – Rs 2,100 daily" },
  { icon: "🚀", text: "Fastest earnings growth plan" },
  { icon: "👑", text: "Priority support & assignments" },
  { icon: "🎁", text: "Exclusive streak bonuses unlocked" },
];

export const SuperDuperPlanPopup = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show only if the signup flag was set AND popup not yet seen
    const shouldShow  = localStorage.getItem("assignearn_show_superdupe_popup") === "true";
    const alreadySeen = localStorage.getItem(LS_KEY) === "true";

    if (shouldShow && !alreadySeen) {
      // Small delay so dashboard loads first
      const t = setTimeout(() => setOpen(true), 900);
      return () => clearTimeout(t);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem(LS_KEY, "true");
    localStorage.removeItem("assignearn_show_superdupe_popup");
    setOpen(false);
  };

  const handleActivate = () => {
    handleClose();
    navigate("/deposit/super-duper");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md relative overflow-hidden rounded-3xl border border-yellow-500/40 shadow-2xl shadow-yellow-500/20 bg-gradient-to-b from-[#0d0d1a] via-[#111827] to-[#0a0a14]">

              {/* Top glow strip */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400" />

              {/* Animated shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
              />

              {/* Dismiss */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative p-6 sm:p-8">
                {/* Badges row */}
                <div className="flex items-center gap-2 flex-wrap mb-4">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 px-2.5 py-1 rounded-full">
                    <Crown className="h-3 w-3" /> MOST RECOMMENDED
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-orange-500/20 border border-orange-500/40 text-orange-400 px-2.5 py-1 rounded-full">
                    <TrendingUp className="h-3 w-3" /> TRENDING
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-red-500/20 border border-red-500/40 text-red-400 px-2.5 py-1 rounded-full">
                    <Flame className="h-3 w-3" /> HOT
                  </span>
                </div>

                {/* Headline */}
                <div className="flex items-start gap-3 mb-1">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="shrink-0 p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg shadow-yellow-500/30"
                  >
                    <Zap className="h-7 w-7 text-black" />
                  </motion.div>
                  <div>
                    <p className="text-xs text-yellow-400/80 font-semibold uppercase tracking-widest mb-0.5">
                      Welcome to AssignEarn
                    </p>
                    <h2 className="text-2xl font-black text-white leading-tight">
                      Super Duper Plan
                    </h2>
                  </div>
                </div>

                {/* Price hero */}
                <div className="mt-4 mb-5 flex items-end gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Plan cost</p>
                    <p className="text-4xl font-black text-yellow-400">
                      FREE
                    </p>
                  </div>
                  <div className="pb-1 text-muted-foreground">→</div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Daily earnings</p>
                    <p className="text-2xl font-black text-green-400">
                      Rs 1,700–2,100
                    </p>
                  </div>
                </div>

                {/* Sparkle divider */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-500/30" />
                  <Sparkles className="h-4 w-4 text-yellow-400" />
                  <div className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-500/30" />
                </div>

                {/* Feature list */}
                <ul className="space-y-2 mb-6">
                  {FEATURES.map((f, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + i * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                      <span className="text-sm text-foreground/90">
                        <span className="mr-1.5">{f.icon}</span>{f.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* Star rating */}
                <div className="flex items-center gap-1.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">Rated #1 by 2,400+ earners</span>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleActivate}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-bold text-base h-12 gap-2 shadow-lg shadow-yellow-500/30"
                  >
                    <Zap className="h-5 w-5" />
                    Activate Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleClose}
                    className="sm:w-auto text-muted-foreground hover:text-foreground text-sm"
                  >
                    Maybe later
                  </Button>
                </div>

                <p className="text-center text-[11px] text-muted-foreground mt-3">
                  This offer is shown only once. View all plans anytime in the Plans section.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
