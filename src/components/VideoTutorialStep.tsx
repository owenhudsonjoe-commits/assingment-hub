import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface VideoTutorialStepProps {
  step: number;
  totalSteps: number;
  title: string;
  titleUrdu: string;
  description: string;
  descriptionUrdu: string;
  icon: LucideIcon;
  features: string[];
  isActive: boolean;
  onClick: () => void;
}

export function VideoTutorialStep({
  step,
  totalSteps,
  title,
  titleUrdu,
  description,
  descriptionUrdu,
  icon: Icon,
  features,
  isActive,
  onClick,
}: VideoTutorialStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: step * 0.1 }}
    >
      <Card
        className={`cursor-pointer transition-all duration-300 ${
          isActive
            ? "border-primary bg-primary/5 shadow-lg shadow-primary/20"
            : "hover:border-primary/50 hover:bg-primary/5"
        }`}
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isActive ? "bg-primary text-primary-foreground" : "bg-primary/10"
              }`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-primary">
                  Step {step} of {totalSteps}
                </span>
                {isActive && (
                  <span className="text-xs bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                )}
              </div>
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground mb-1">{titleUrdu}</p>
              <p className="text-sm text-muted-foreground mb-2">{description}</p>
              <p className="text-xs text-muted-foreground/80 italic">{descriptionUrdu}</p>
              
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 space-y-2"
                >
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
          
          {isActive && (
            <div className="mt-4">
              <Progress value={(step / totalSteps) * 100} className="h-1" />
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
