import { motion } from "framer-motion";
import { Trophy, Medal, Crown, Star, TrendingUp } from "lucide-react";

const topEarners = [
  { rank: 1, name: "Muhammad Usman", city: "Lahore", earnings: 156000, assignments: 89, avatar: "MU" },
  { rank: 2, name: "Fatima Zahra", city: "Karachi", earnings: 142500, assignments: 78, avatar: "FZ" },
  { rank: 3, name: "Ahmed Raza", city: "Islamabad", earnings: 128000, assignments: 72, avatar: "AR" },
  { rank: 4, name: "Sana Malik", city: "Rawalpindi", earnings: 115000, assignments: 65, avatar: "SM" },
  { rank: 5, name: "Bilal Hussain", city: "Faisalabad", earnings: 98000, assignments: 58, avatar: "BH" },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-5 w-5 text-yellow-400" />;
    case 2:
      return <Medal className="h-5 w-5 text-gray-300" />;
    case 3:
      return <Medal className="h-5 w-5 text-amber-600" />;
    default:
      return <span className="text-muted-foreground font-bold">#{rank}</span>;
  }
};

const getRankGradient = (rank: number) => {
  switch (rank) {
    case 1:
      return "from-yellow-500/20 via-yellow-500/10 to-transparent border-yellow-500/30";
    case 2:
      return "from-gray-400/20 via-gray-400/10 to-transparent border-gray-400/30";
    case 3:
      return "from-amber-600/20 via-amber-600/10 to-transparent border-amber-600/30";
    default:
      return "from-primary/10 via-transparent to-transparent border-border/50";
  }
};

export const TopEarnersLeaderboard = () => {
  return (
    <div className="glass rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Top Earners This Month</h3>
            <p className="text-xs text-muted-foreground">February 2026 Leaderboard</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full">
          <Star className="h-4 w-4 text-green-500 fill-green-500" />
          <span className="text-green-500 text-sm font-semibold">Updated Live</span>
        </div>
      </div>

      <div className="space-y-3">
        {topEarners.map((earner, index) => (
          <motion.div
            key={earner.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative overflow-hidden rounded-xl p-4 bg-gradient-to-r ${getRankGradient(earner.rank)} border`}
          >
            {earner.rank <= 3 && (
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-yellow-500/10 to-transparent" />
            )}
            
            <div className="flex items-center justify-between relative">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center">
                  {getRankIcon(earner.rank)}
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                  earner.rank === 1 
                    ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-background' 
                    : earner.rank === 2
                    ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-background'
                    : earner.rank === 3
                    ? 'bg-gradient-to-br from-amber-500 to-amber-700 text-background'
                    : 'bg-gradient-to-br from-primary to-primary/60 text-primary-foreground'
                }`}>
                  {earner.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{earner.name}</p>
                  <p className="text-sm text-muted-foreground">{earner.city} • {earner.assignments} assignments</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center gap-1 text-green-500 font-bold text-lg">
                  <TrendingUp className="h-4 w-4" />
                  Rs {earner.earnings.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">Total Earned</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-muted-foreground mt-4"
      >
        🎯 Complete more assignments to climb the leaderboard!
      </motion.p>
    </div>
  );
};
