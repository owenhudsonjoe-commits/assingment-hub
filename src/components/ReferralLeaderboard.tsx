import { motion } from "framer-motion";
import { Trophy, Users, Gift, Crown, Medal, Star } from "lucide-react";

const topReferrers = [
  { rank: 1, name: "Ahmed K.", city: "Karachi", referrals: 87, earnings: 43500 },
  { rank: 2, name: "Sara A.", city: "Lahore", referrals: 65, earnings: 32500 },
  { rank: 3, name: "Usman R.", city: "Islamabad", referrals: 52, earnings: 26000 },
  { rank: 4, name: "Fatima Z.", city: "Faisalabad", referrals: 41, earnings: 20500 },
  { rank: 5, name: "Ali Hassan", city: "Rawalpindi", referrals: 38, earnings: 19000 },
];

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
  return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
};

const getRankBg = (rank: number) => {
  if (rank === 1) return "bg-gradient-to-r from-yellow-500/20 to-amber-500/10 border-yellow-500/30";
  if (rank === 2) return "bg-gradient-to-r from-gray-400/20 to-gray-500/10 border-gray-400/30";
  if (rank === 3) return "bg-gradient-to-r from-amber-600/20 to-orange-500/10 border-amber-600/30";
  return "bg-background/50 border-border/50";
};

export const ReferralLeaderboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl p-6 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Referral Champions</h3>
            <p className="text-sm text-muted-foreground">Top earners this month</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
          <Gift className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">Rs 500/referral</span>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-3">
        {topReferrers.map((referrer, index) => (
          <motion.div
            key={referrer.rank}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-4 p-4 rounded-xl border ${getRankBg(referrer.rank)}`}
          >
            <div className="w-10 h-10 rounded-full bg-background/80 flex items-center justify-center">
              {getRankIcon(referrer.rank)}
            </div>
            
            <div className="flex-1">
              <p className="font-semibold text-foreground">{referrer.name}</p>
              <p className="text-xs text-muted-foreground">{referrer.city}</p>
            </div>

            <div className="text-center">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-3 w-3" />
                <span>{referrer.referrals}</span>
              </div>
              <p className="text-xs text-muted-foreground">referrals</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-primary">Rs {referrer.earnings.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">earned</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Star className="h-5 w-5 text-yellow-500" />
          <span className="font-semibold text-foreground">Join the leaderboard!</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Invite friends and earn <strong className="text-primary">Rs 500</strong> for each successful referral
        </p>
      </motion.div>
    </motion.div>
  );
};
