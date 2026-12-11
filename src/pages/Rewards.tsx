import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Gift, Star, Sparkles, Trophy, Zap } from "lucide-react";
import { DailyRewards } from "@/components/DailyRewards";
import { WeeklyBonus } from "@/components/WeeklyBonus";
import { SpinWheel } from "@/components/SpinWheel";
import { BeginnerBonus } from "@/components/BeginnerBonus";
import { LimitedTimeOffer } from "@/components/LimitedTimeOffer";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const sections = [
  {
    key: "daily",
    icon: <Gift className="h-5 w-5 text-primary" />,
    title: "Daily",
    accent: "Rewards",
    desc: "Claim every day to build your streak — up to Rs 500 on Day 7!",
    delay: 0.1,
  },
  {
    key: "weekly",
    icon: <Trophy className="h-5 w-5 text-yellow-400" />,
    title: "Weekly",
    accent: "Bonus",
    desc: "Login 7 days in a row to unlock the Rs 2,000 Weekly Jackpot.",
    delay: 0.2,
  },
  {
    key: "spin",
    icon: <Zap className="h-5 w-5 text-purple-400" />,
    title: "3-Day",
    accent: "Lucky Spin",
    desc: "Spin the wheel every 3 days — win up to Rs 1,000!",
    delay: 0.3,
  },
];

export default function Rewards() {
  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Gift className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Rewards & Bonuses</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-10 max-w-4xl">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Special Offers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-3">
            Earn Extra <span className="text-primary">Every Day</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Three ways to boost your balance on top of your regular assignment earnings.
          </p>
        </motion.div>

        {/* Feature cards overview */}
        <div className="grid sm:grid-cols-3 gap-4">
          {sections.map((s) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: s.delay }}
              className="glass rounded-2xl p-4 border border-border/50 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                {s.icon}
                <span className="font-bold text-sm">
                  {s.title} <span className="text-primary">{s.accent}</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Daily Rewards ─────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Gift className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-bold">
              Daily <span className="text-primary">Rewards</span>
            </h3>
            <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
              Resets daily
            </span>
          </div>
          <DailyRewards />
        </motion.section>

        {/* ── Weekly Bonus ──────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="h-5 w-5 text-yellow-400" />
            <h3 className="text-xl font-bold">
              Weekly <span className="text-yellow-400">Bonus</span>
            </h3>
            <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">
              Resets weekly
            </span>
          </div>
          <WeeklyBonus />
        </motion.section>

        {/* ── 3-Day Spin ────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-purple-400" />
            <h3 className="text-xl font-bold">
              3-Day <span className="text-purple-400">Lucky Spin</span>
            </h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">
              Every 3 days
            </span>
          </div>
          <SpinWheel />
        </motion.section>

        {/* ── Special Offers ────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-bold">
              Special <span className="text-primary">Offers</span>
            </h3>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <LimitedTimeOffer />
            <BeginnerBonus />
          </div>
        </motion.section>

        {/* ── More Ways to Earn ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-8 text-center"
        >
          <Sparkles className="h-10 w-10 text-primary mx-auto mb-3" />
          <h3 className="text-xl font-bold mb-2">More Ways to Earn</h3>
          <p className="text-muted-foreground text-sm mb-5">
            Refer friends and complete assignments for even more income.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/referrals">
              <Button variant="outline" className="gap-2">
                Referral Bonus
              </Button>
            </Link>
            <Link to="/plans">
              <Button className="btn-glow gap-2">Start Earning</Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
