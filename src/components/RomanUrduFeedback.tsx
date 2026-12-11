import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { MessageCircle, Star, Heart, Zap, Trophy, Sparkles } from "lucide-react";

const FEEDBACKS = [
  { text: "Wah bhai! Bohat acha kaam kiya", icon: Star, color: "text-cyber-gold" },
  { text: "Mehnat rang la rahi hai, keep going!", icon: Zap, color: "text-primary" },
  { text: "Aap toh kamaal kar rahe ho", icon: Trophy, color: "text-cyber-gold" },
  { text: "Zabardast progress ho rahi hai", icon: Sparkles, color: "text-purple-400" },
  { text: "Yeh hui na baat! Lage raho", icon: Heart, color: "text-red-400" },
  { text: "Masha Allah, bohat achi kamai", icon: Star, color: "text-cyber-gold" },
  { text: "Aap real hero ho! 🦸‍♂️", icon: Trophy, color: "text-primary" },
  { text: "Kaam mein tarakki ho rahi hai", icon: Zap, color: "text-green-400" },
  { text: "Boss level performance! 💪", icon: Sparkles, color: "text-cyber-gold" },
  { text: "Aaj ka din bohat productive raha", icon: Heart, color: "text-pink-400" },
];

export function RomanUrduFeedback() {
  const [currentFeedback, setCurrentFeedback] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentFeedback((prev) => (prev + 1) % FEEDBACKS.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const feedback = FEEDBACKS[currentFeedback];
  const Icon = feedback.icon;

  return (
    <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-card to-cyber-gold/10 p-4">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-cyber-gold/5 animate-shimmer" />
      
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex-shrink-0">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-cyber-gold flex items-center justify-center"
          >
            <MessageCircle className="h-5 w-5 text-background" />
          </motion.div>
        </div>
        
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentFeedback}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-2"
            >
              <Icon className={`h-5 w-5 ${feedback.color}`} />
              <p className="text-sm md:text-base font-medium text-foreground">
                {feedback.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
