import { motion } from "framer-motion";
import { Users, DollarSign, CheckCircle, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export const SocialProofBanner = () => {
  const [stats, setStats] = useState({
    activeUsers: 847,
    todayEarnings: 234500,
    completedToday: 1234
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3),
        todayEarnings: prev.todayEarnings + Math.floor(Math.random() * 500),
        completedToday: prev.completedToday + Math.floor(Math.random() * 2)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-y border-primary/20 py-3 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2"
          >
            <div className="flex -space-x-2">
              {['MU', 'FZ', 'AR', 'SM'].map((initials, i) => (
                <div 
                  key={i}
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-[10px] font-bold text-primary-foreground border-2 border-background"
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-foreground">
              <strong className="text-primary">{stats.activeUsers.toLocaleString()}</strong> users online now
            </span>
          </motion.div>

          <div className="h-4 w-px bg-border hidden sm:block" />

          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-foreground">
              <strong className="text-green-500">Rs {stats.todayEarnings.toLocaleString()}</strong> earned today
            </span>
          </div>

          <div className="h-4 w-px bg-border hidden sm:block" />

          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">
              <strong className="text-primary">{stats.completedToday.toLocaleString()}</strong> assignments completed today
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
