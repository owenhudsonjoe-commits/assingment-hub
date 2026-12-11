import { motion } from "framer-motion";
import { TrendingUp, Calendar, Target, Sparkles } from "lucide-react";

interface QuickStatsProps {
  todayEarnings: number;
  weeklyEarnings: number;
  pendingCount: number;
  streak: number;
}

export function QuickStats({ todayEarnings, weeklyEarnings, pendingCount, streak }: QuickStatsProps) {
  const stats = [
    {
      label: "Aaj Ki Kamai",
      value: `Rs ${todayEarnings.toLocaleString()}`,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Is Hafta",
      value: `Rs ${weeklyEarnings.toLocaleString()}`,
      icon: Calendar,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Pending Kaam",
      value: pendingCount.toString(),
      icon: Target,
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-500/10",
    },
    {
      label: "Din Ka Streak",
      value: `${streak} 🔥`,
      icon: Sparkles,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="relative overflow-hidden rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-4"
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${stat.color}`} />
            
            <div className="relative z-10">
              <div className={`w-8 h-8 rounded-lg ${stat.bgColor} flex items-center justify-center mb-2`}>
                <Icon className="h-4 w-4 text-foreground" />
              </div>
              
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
