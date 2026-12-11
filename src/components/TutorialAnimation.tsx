import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, 
  CreditCard, 
  FileText, 
  Edit3, 
  Upload, 
  CheckCircle2, 
  Wallet,
  ArrowRight,
  Smartphone,
  Star
} from "lucide-react";

interface TutorialAnimationProps {
  activeStep: number;
}

const stepAnimations = [
  // Step 1: Sign Up
  {
    elements: [
      { icon: Smartphone, label: "Open App", delay: 0 },
      { icon: UserPlus, label: "Create Account", delay: 0.3 },
      { icon: CheckCircle2, label: "Verified!", delay: 0.6 },
    ],
    color: "from-blue-500 to-cyan-500",
  },
  // Step 2: Choose Plan
  {
    elements: [
      { icon: CreditCard, label: "Rs 500", delay: 0 },
      { icon: CreditCard, label: "Rs 1,000", delay: 0.2 },
      { icon: CreditCard, label: "Rs 5,000", delay: 0.4 },
      { icon: Star, label: "Selected!", delay: 0.7 },
    ],
    color: "from-purple-500 to-pink-500",
  },
  // Step 3: Deposit
  {
    elements: [
      { icon: Wallet, label: "EasyPaisa", delay: 0 },
      { icon: Upload, label: "Screenshot", delay: 0.3 },
      { icon: CheckCircle2, label: "Approved!", delay: 0.6 },
    ],
    color: "from-green-500 to-emerald-500",
  },
  // Step 4: Get Assignment
  {
    elements: [
      { icon: FileText, label: "AI Generated", delay: 0 },
      { icon: Edit3, label: "Topic Assigned", delay: 0.3 },
      { icon: CheckCircle2, label: "Ready!", delay: 0.6 },
    ],
    color: "from-orange-500 to-yellow-500",
  },
  // Step 5: Complete Work
  {
    elements: [
      { icon: Edit3, label: "Write Pages", delay: 0 },
      { icon: Upload, label: "Submit Work", delay: 0.3 },
      { icon: CheckCircle2, label: "Submitted!", delay: 0.6 },
    ],
    color: "from-red-500 to-pink-500",
  },
  // Step 6: Get Paid
  {
    elements: [
      { icon: CheckCircle2, label: "Approved", delay: 0 },
      { icon: Wallet, label: "Balance Added", delay: 0.3 },
      { icon: CreditCard, label: "Withdraw!", delay: 0.6 },
    ],
    color: "from-emerald-500 to-teal-500",
  },
];

export function TutorialAnimation({ activeStep }: TutorialAnimationProps) {
  const currentAnimation = stepAnimations[activeStep - 1] || stepAnimations[0];

  return (
    <div className="relative w-full h-80 rounded-2xl bg-gradient-to-br from-background to-muted/30 border border-border overflow-hidden">
      {/* Background gradient */}
      <div
        className={`absolute inset-0 opacity-20 bg-gradient-to-br ${currentAnimation.color}`}
      />

      {/* Phone mockup */}
      <div className="absolute inset-4 flex items-center justify-center">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-48 h-64 bg-card rounded-3xl border-4 border-foreground/20 shadow-2xl overflow-hidden"
        >
          {/* Phone notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-foreground/20 rounded-b-xl" />

          {/* Phone content */}
          <div className="p-4 pt-8 h-full flex flex-col items-center justify-center gap-4">
            <AnimatePresence mode="wait">
              {currentAnimation.elements.map((element, index) => (
                <motion.div
                  key={`${activeStep}-${index}`}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ delay: element.delay, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${currentAnimation.color} flex items-center justify-center`}
                  >
                    <element.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm font-medium">{element.label}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Step indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {stepAnimations.map((_, index) => (
          <motion.div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index + 1 === activeStep ? "bg-primary" : "bg-primary/30"
            }`}
            animate={{ scale: index + 1 === activeStep ? 1.2 : 1 }}
          />
        ))}
      </div>

      {/* Arrow indicators */}
      {activeStep < 6 && (
        <motion.div
          className="absolute right-4 top-1/2 -translate-y-1/2"
          animate={{ x: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          <ArrowRight className="h-6 w-6 text-primary" />
        </motion.div>
      )}
    </div>
  );
}
