import { motion } from "framer-motion";
import { Gift, Sparkles, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const BeginnerBonus = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden"
    >
      <div className="glass rounded-3xl p-8 border-2 border-primary/30 relative">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 animate-pulse" />
        
        {/* Sparkle decorations */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 -right-10 w-40 h-40"
        >
          <Sparkles className="w-full h-full text-primary/20" />
        </motion.div>

        <div className="relative z-10">
          <div className="flex items-start gap-4">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/30"
            >
              <Gift className="h-8 w-8 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 text-xs font-bold rounded-full flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  NEW USER BONUS
                </span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Get <span className="text-primary">Rs 200 Extra</span> on First Deposit!
              </h3>
              <p className="text-muted-foreground mb-4">
                Sign up today and receive a Rs 200 bonus added to your first withdrawal. Limited time offer for new members only!
              </p>
              
              <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span className="text-foreground">Instant Activation</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Gift className="h-4 w-4 text-primary" />
                  <span className="text-foreground">No Coupon Needed</span>
                </div>
              </div>

              <Button 
                onClick={() => navigate("/auth")}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg shadow-yellow-500/30"
              >
                Claim Your Bonus
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
