import { useEffect, useState } from "react";
import { Gift, PartyPopper } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface ReferralBonusCardProps {
  userId?: string;
}

export const ReferralBonusCard = ({ userId }: ReferralBonusCardProps) => {
  const [showBonus, setShowBonus] = useState(false);

  useEffect(() => {
    if (!userId) return;

    const checkReferralBonus = async () => {
      // Check if user just received a referral bonus
      const { data: profile } = await supabase
        .from("profiles")
        .select("referred_by, referral_bonus_given")
        .eq("user_id", userId)
        .single();

      if (profile?.referred_by && profile?.referral_bonus_given) {
        // Check if this is a recent bonus (within last minute)
        const { data: transaction } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", userId)
          .eq("type", "Referral Bonus")
          .order("created_at", { ascending: false })
          .limit(1)
          .single();

        if (transaction) {
          const createdAt = new Date(transaction.created_at);
          const now = new Date();
          const diffMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);
          
          // Show bonus card if transaction was created in last 2 minutes
          if (diffMinutes < 2) {
            setShowBonus(true);
          }
        }
      }
    };

    checkReferralBonus();
  }, [userId]);

  if (!showBonus) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="my-6 p-6 rounded-2xl bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-yellow-500/20 border-2 border-yellow-500/50"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <PartyPopper className="h-6 w-6 text-yellow-500 animate-bounce" />
          <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
            🎉 Congratulations! 🎉
          </span>
          <PartyPopper className="h-6 w-6 text-yellow-500 animate-bounce" />
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-2">
          <Gift className="h-8 w-8 text-green-500" />
          <span className="text-2xl font-bold text-green-500">Rs 500</span>
        </div>
        
        <p className="text-center text-sm text-muted-foreground">
          Referral bonus has been added to your wallet!
        </p>
        <p className="text-center text-xs text-muted-foreground mt-1">
          Complete your first assignment to unlock it for withdrawal.
        </p>
      </motion.div>
    </AnimatePresence>
  );
};
