import { motion } from "framer-motion";
import { Users, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export const UrgencyCounter = () => {
  const [spotsLeft, setSpotsLeft] = useState(47);
  const [joinedRecently, setJoinedRecently] = useState(23);

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly decrease spots
      if (Math.random() > 0.7 && spotsLeft > 10) {
        setSpotsLeft(prev => prev - 1);
      }
      // Randomly increase joined count
      if (Math.random() > 0.5) {
        setJoinedRecently(prev => prev + Math.floor(Math.random() * 2));
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [spotsLeft]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 border border-red-500/30 rounded-2xl p-4"
    >
      <div className="flex flex-wrap items-center justify-center gap-6">
        {/* Spots Left */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Limited Spots Today</p>
            <p className="text-lg font-bold text-red-500">
              Only <span className="text-2xl">{spotsLeft}</span> left!
            </p>
          </div>
        </motion.div>

        <div className="h-10 w-px bg-border hidden sm:block" />

        {/* Joined Recently */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Joined in last hour</p>
            <p className="text-lg font-bold text-green-500">
              +{joinedRecently} users
            </p>
          </div>
        </div>

        <div className="h-10 w-px bg-border hidden sm:block" />

        {/* Live indicator */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-foreground">LIVE</span>
        </div>
      </div>
    </motion.div>
  );
};
