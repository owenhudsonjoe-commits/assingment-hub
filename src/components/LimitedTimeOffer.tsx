import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, Zap, Gift, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const LimitedTimeOffer = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-red-500/20 to-orange-500/20 rounded-2xl" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
      
      {/* Fire particles */}
      <div className="absolute top-0 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0s' }} />
      <div className="absolute top-2 left-1/2 w-1 h-1 bg-yellow-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1 right-1/4 w-2 h-2 bg-red-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '1s' }} />

      <div className="relative glass rounded-2xl p-6 border-2 border-orange-500/50">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <motion.div 
              animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl"
            >
              <Flame className="h-8 w-8 text-white" />
            </motion.div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded animate-pulse">
                  🔥 HOT DEAL
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground">
                New Year Special: <span className="text-orange-500">Double Bonus!</span>
              </h3>
              <p className="text-muted-foreground text-sm">
                Deposit Rs 2000+ today and get 2X referral bonus (Rs 1000 per referral)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Countdown */}
            <div className="flex items-center gap-1">
              <Clock className="h-5 w-5 text-orange-500 mr-2" />
              <div className="flex gap-1">
                <div className="bg-background/80 px-3 py-2 rounded-lg text-center min-w-[50px]">
                  <span className="text-2xl font-bold text-orange-500">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <p className="text-xs text-muted-foreground">Hours</p>
                </div>
                <span className="text-2xl font-bold text-orange-500">:</span>
                <div className="bg-background/80 px-3 py-2 rounded-lg text-center min-w-[50px]">
                  <span className="text-2xl font-bold text-orange-500">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <p className="text-xs text-muted-foreground">Mins</p>
                </div>
                <span className="text-2xl font-bold text-orange-500">:</span>
                <div className="bg-background/80 px-3 py-2 rounded-lg text-center min-w-[50px]">
                  <span className="text-2xl font-bold text-orange-500">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <p className="text-xs text-muted-foreground">Secs</p>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => navigate("/auth")}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold px-6 py-6 shadow-lg shadow-orange-500/30"
            >
              <Gift className="mr-2 h-5 w-5" />
              Claim Offer
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
