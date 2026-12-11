import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  Flame, 
  Crown, 
  Rocket, 
  Star, 
  Heart, 
  Shield,
  Award,
  Gift
} from "lucide-react";

const badges = [
  { 
    icon: Zap, 
    name: "Fast Starter", 
    description: "Complete first assignment in 24hrs",
    color: "from-yellow-500 to-orange-500",
    unlocked: true
  },
  { 
    icon: Target, 
    name: "Sharpshooter", 
    description: "100% approval rate on 5 assignments",
    color: "from-green-500 to-emerald-500",
    unlocked: true
  },
  { 
    icon: Flame, 
    name: "On Fire", 
    description: "7-day earning streak",
    color: "from-red-500 to-orange-500",
    unlocked: true
  },
  { 
    icon: Crown, 
    name: "Top Earner", 
    description: "Earn Rs 50,000+ in a month",
    color: "from-yellow-400 to-yellow-600",
    unlocked: false
  },
  { 
    icon: Rocket, 
    name: "Speedster", 
    description: "Submit 3 assignments in one day",
    color: "from-blue-500 to-cyan-500",
    unlocked: false
  },
  { 
    icon: Heart, 
    name: "Community Star", 
    description: "Refer 10+ friends",
    color: "from-pink-500 to-rose-500",
    unlocked: false
  },
  { 
    icon: Shield, 
    name: "Trusted Member", 
    description: "30 days active on platform",
    color: "from-purple-500 to-indigo-500",
    unlocked: true
  },
  { 
    icon: Award, 
    name: "Champion", 
    description: "Complete 50+ assignments",
    color: "from-cyan-500 to-blue-500",
    unlocked: false
  },
];

export const AchievementBadges = () => {
  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="glass rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
            <Star className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Achievement Badges</h3>
            <p className="text-xs text-muted-foreground">{unlockedCount}/{badges.length} Unlocked</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-primary/10 rounded-full">
          <span className="text-primary text-sm font-semibold">+500 bonus each!</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.name}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, type: "spring" }}
            className={`relative group cursor-pointer ${!badge.unlocked && 'opacity-40'}`}
          >
            <div className={`aspect-square rounded-xl flex items-center justify-center bg-gradient-to-br ${badge.color} shadow-lg ${
              badge.unlocked ? 'shadow-primary/20' : 'grayscale'
            } group-hover:scale-110 transition-transform`}>
              <badge.icon className="h-6 w-6 text-white" />
              {badge.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                >
                  <span className="text-white text-xs">✓</span>
                </motion.div>
              )}
              {!badge.unlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-xl">
                  <Gift className="h-5 w-5 text-muted-foreground" />
                </div>
              )}
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="bg-background border border-border rounded-lg p-2 shadow-xl whitespace-nowrap">
                <p className="text-sm font-semibold text-foreground">{badge.name}</p>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
