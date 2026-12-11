import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Users, Award } from "lucide-react";
import { TopEarnersLeaderboard } from "@/components/TopEarnersLeaderboard";
import { ReferralLeaderboard } from "@/components/ReferralLeaderboard";
import { AchievementBadges } from "@/components/AchievementBadges";
import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function Leaderboard() {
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
              <Trophy className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Leaderboard</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Top Performers</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
            Hall of <span className="text-primary">Fame</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our top earners and referral champions this week
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <TopEarnersLeaderboard />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ReferralLeaderboard />
          </motion.div>
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold">
              <Award className="inline h-6 w-6 text-primary mr-2" />
              Achievement <span className="text-primary">Badges</span>
            </h3>
          </div>
          <AchievementBadges />
        </motion.div>
      </main>
    </div>
  );
}