import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, X, BookOpen, UserPlus, CreditCard, FileText, Edit3, Wallet, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { TutorialAnimation } from "./TutorialAnimation";
import { VideoTutorialStep } from "./VideoTutorialStep";

const tutorialSteps = [
  {
    id: 1,
    title: "Create Account",
    titleUrdu: "Sign Up Karein",
    description: "Sign up in 30 seconds with your basic details",
    descriptionUrdu: "Apna account banayein sirf 30 seconds mein",
    icon: UserPlus,
    features: ["Name aur email daalein", "Phone number verify karein", "Password set karein"],
  },
  {
    id: 2,
    title: "Choose Your Plan",
    titleUrdu: "Plan Chunein",
    description: "Select a plan that fits your earning goals",
    descriptionUrdu: "Apni earning goals ke mutabiq plan select karein",
    icon: CreditCard,
    features: ["Rs 500 se Rs 10,000 tak plans", "Zyada deposit = zyada earning", "Koi hidden charges nahi"],
  },
  {
    id: 3,
    title: "Make Deposit",
    titleUrdu: "Deposit Karein",
    description: "Make secure payment via Easypaisa",
    descriptionUrdu: "Easypaisa se secure payment karein",
    icon: Wallet,
    features: ["Easypaisa number pe send karein", "Screenshot upload karein", "2-5 minute mein verify ho jaye ga"],
  },
  {
    id: 4,
    title: "Get Assignments",
    titleUrdu: "Assignment Milein",
    description: "Receive work immediately after deposit approval",
    descriptionUrdu: "Deposit approve hote hi kaam mil jaye ga",
    icon: FileText,
    features: ["AI generated assignments", "Daily pages milein ge", "Deadline ke saath"],
  },
  {
    id: 5,
    title: "Complete Work",
    titleUrdu: "Kaam Complete Karein",
    description: "Complete and submit your assignments",
    descriptionUrdu: "Assignment complete karke submit karein",
    icon: Edit3,
    features: ["Instructions follow karein", "Deadline se pehle submit", "Quality maintain karein"],
  },
  {
    id: 6,
    title: "Earn Money",
    titleUrdu: "Paisa Kamayein",
    description: "Get paid when your work is approved",
    descriptionUrdu: "Kaam approve hote hi earning mil jaye gi",
    icon: CheckCircle2,
    features: ["Daily earning balance mein", "Withdraw kabhi bhi", "Easypaisa pe instant transfer"],
  },
];

export function TutorialPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || !isOpen) return;
    
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= tutorialSteps.length) {
          setIsPlaying(false);
          return 1;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [isPlaying, isOpen]);

  return (
    <>
      {/* Small Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-2xl p-6 cursor-pointer group relative overflow-hidden"
        onClick={() => setIsOpen(true)}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary/30 transition-colors relative">
            <Play className="h-8 w-8 text-primary" />
            <div className="absolute inset-0 rounded-xl animate-ping bg-primary/20 opacity-0 group-hover:opacity-75" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-xs text-primary font-semibold uppercase tracking-wider">Video Tutorial</span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Kaise Kaam Karta Hai?</h3>
            <p className="text-sm text-muted-foreground">Step by step guide dekhen - sirf 2 minute</p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-primary">
            <span className="text-sm font-medium">Watch Now</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.div>
          </div>
        </div>

        {/* Mini step indicators */}
        <div className="flex gap-1 mt-4">
          {tutorialSteps.map((_, index) => (
            <div
              key={index}
              className="h-1 flex-1 rounded-full bg-primary/20"
            />
          ))}
        </div>
      </motion.div>

      {/* Full Tutorial Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-6xl w-[95vw] max-h-[90vh] p-0 overflow-hidden bg-background border-border">
          <DialogTitle className="sr-only">Video Tutorial - Kaise Kaam Karta Hai</DialogTitle>
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Video Tutorial</h2>
                <p className="text-sm text-muted-foreground">Step {currentStep} of {tutorialSteps.length}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 max-h-[calc(90vh-140px)]">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Animation Side */}
              <div className="flex items-center justify-center">
                <TutorialAnimation activeStep={currentStep} />
              </div>

              {/* Steps Side */}
              <div className="space-y-3 overflow-y-auto max-h-[50vh] lg:max-h-[60vh] pr-2">
                {tutorialSteps.map((step, index) => (
                  <VideoTutorialStep
                    key={step.id}
                    step={index + 1}
                    totalSteps={tutorialSteps.length}
                    title={step.title}
                    titleUrdu={step.titleUrdu}
                    description={step.description}
                    descriptionUrdu={step.descriptionUrdu}
                    icon={step.icon}
                    features={step.features}
                    isActive={currentStep === index + 1}
                    onClick={() => {
                      setCurrentStep(index + 1);
                      setIsPlaying(false);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="p-4 border-t border-border flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
            >
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant={isPlaying ? "secondary" : "default"}
                onClick={() => setIsPlaying(!isPlaying)}
                className="gap-2"
              >
                {isPlaying ? (
                  <>Pause</>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Auto Play
                  </>
                )}
              </Button>
            </div>

            <Button
              onClick={() => {
                if (currentStep < tutorialSteps.length) {
                  setCurrentStep(currentStep + 1);
                } else {
                  setIsOpen(false);
                }
              }}
            >
              {currentStep === tutorialSteps.length ? "Done" : "Next"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
