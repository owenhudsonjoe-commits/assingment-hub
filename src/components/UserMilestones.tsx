import { motion } from "framer-motion";
import { Trophy, Star, Target, Zap, Award, Crown, Flame, Rocket } from "lucide-react";

interface MilestoneProps {
  completedAssignments: number;
  totalEarnings: number;
  referralCount: number;
}

const MILESTONES = [
  { id: 1, title: "Pehla Qadam", description: "Pehla assignment complete kiya", icon: Star, threshold: 1, type: "assignments" },
  { id: 2, title: "Mehnat Kash", description: "5 assignments mukammal", icon: Zap, threshold: 5, type: "assignments" },
  { id: 3, title: "Pro Worker", description: "10 assignments complete", icon: Target, threshold: 10, type: "assignments" },
  { id: 4, title: "Champion", description: "25 assignments ka hero", icon: Trophy, threshold: 25, type: "assignments" },
  { id: 5, title: "Master Mind", description: "50 assignments ki fatah", icon: Crown, threshold: 50, type: "assignments" },
  { id: 6, title: "Kamai Shuru", description: "Rs 500+ kamaya", icon: Award, threshold: 500, type: "earnings" },
  { id: 7, title: "Paisa Hi Paisa", description: "Rs 5000+ ki kamai", icon: Flame, threshold: 5000, type: "earnings" },
  { id: 8, title: "Lakhpati Road", description: "Rs 25000+ earned", icon: Rocket, threshold: 25000, type: "earnings" },
];

export function UserMilestones({ completedAssignments, totalEarnings, referralCount }: MilestoneProps) {
  const getMilestoneProgress = (milestone: typeof MILESTONES[0]) => {
    const current = milestone.type === "assignments" ? completedAssignments : totalEarnings;
    const progress = Math.min((current / milestone.threshold) * 100, 100);
    return { current, progress, unlocked: current >= milestone.threshold };
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
        <Trophy className="h-5 w-5 text-cyber-gold" />
        Aapke Milestones
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {MILESTONES.map((milestone, index) => {
          const { current, progress, unlocked } = getMilestoneProgress(milestone);
          const Icon = milestone.icon;
          
          return (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-3 rounded-xl border transition-all duration-300 ${
                unlocked 
                  ? "bg-gradient-to-br from-cyber-gold/20 to-primary/20 border-cyber-gold/50 shadow-lg shadow-cyber-gold/20" 
                  : "bg-card/50 border-border/50 opacity-70"
              }`}
            >
              {/* Glow effect for unlocked */}
              {unlocked && (
                <div className="absolute inset-0 bg-cyber-gold/10 rounded-xl animate-glow-pulse" />
              )}
              
              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  unlocked 
                    ? "bg-gradient-to-br from-cyber-gold to-primary text-background" 
                    : "bg-muted text-muted-foreground"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                
                <h4 className={`font-bold text-sm ${unlocked ? "text-cyber-gold" : "text-muted-foreground"}`}>
                  {milestone.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">{milestone.description}</p>
                
                {/* Progress bar */}
                <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      unlocked 
                        ? "bg-gradient-to-r from-cyber-gold to-primary" 
                        : "bg-primary/50"
                    }`}
                  />
                </div>
                
                <p className="text-xs text-muted-foreground mt-1">
                  {current}/{milestone.threshold}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
