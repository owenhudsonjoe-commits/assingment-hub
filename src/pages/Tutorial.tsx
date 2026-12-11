import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  ArrowRight, 
  UserPlus, 
  CreditCard, 
  Wallet, 
  FileText, 
  Edit3, 
  DollarSign,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";
import { VideoTutorialStep } from "@/components/VideoTutorialStep";
import { TutorialAnimation } from "@/components/TutorialAnimation";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Progress } from "@/components/ui/progress";

const tutorialSteps = [
  {
    step: 1,
    title: "Create Your Account",
    titleUrdu: "Apna Account Banayein",
    description: "Sign up with your name, email, and phone number. It only takes 30 seconds!",
    descriptionUrdu: "Apna naam, email, aur phone number dein. Sirf 30 seconds lagenge!",
    icon: UserPlus,
    features: [
      "Free registration - Muft registration",
      "No documents required - Koi document nahi chahiye",
      "Instant account activation - Fori account activate",
      "Referral code optional - Referral code optional hai",
    ],
  },
  {
    step: 2,
    title: "Choose Your Plan",
    titleUrdu: "Apna Plan Chunein",
    description: "Select an earning plan based on your budget. Plans start from Rs 500.",
    descriptionUrdu: "Apne budget ke mutabiq plan chunein. Rs 500 se shuru hota hai.",
    icon: CreditCard,
    features: [
      "Rs 500 Plan - Daily Rs 150-250 earn karein",
      "Rs 1,000 Plan - Daily Rs 300-500 earn karein",
      "Rs 5,000 Plan - Daily Rs 1,500-2,500 earn karein",
      "Rs 10,000 Plan - Daily Rs 3,000-5,000 earn karein",
    ],
  },
  {
    step: 3,
    title: "Make Deposit",
    titleUrdu: "Deposit Karein",
    description: "Pay via EasyPaisa/JazzCash and upload payment screenshot for verification.",
    descriptionUrdu: "EasyPaisa/JazzCash se payment karein aur screenshot upload karein.",
    icon: Wallet,
    features: [
      "EasyPaisa, JazzCash accepted - Dono qubool hain",
      "Upload payment screenshot - Screenshot upload karein",
      "Auto-verification in 5 mins - 5 minute mein verify",
      "100% secure payment - Bilkul safe payment",
    ],
  },
  {
    step: 4,
    title: "Get Your Assignment",
    titleUrdu: "Assignment Hasil Karein",
    description: "Receive AI-generated assignments based on your plan. Topics are interesting and easy!",
    descriptionUrdu: "AI se generated assignment milega. Topics dilchasp aur asaan hain!",
    icon: FileText,
    features: [
      "AI-generated unique topics - AI se unique topics",
      "Clear instructions given - Saaf instructions milti hain",
      "24-48 hour deadline - 24-48 ghante ka waqt",
      "Page count based on plan - Plan ke hisaab se pages",
    ],
  },
  {
    step: 5,
    title: "Complete & Submit Work",
    titleUrdu: "Kaam Mukammal Karein",
    description: "Write your assignment in your own words and submit. Quality matters!",
    descriptionUrdu: "Apne alfaaz mein likhein aur submit karein. Quality zaroori hai!",
    icon: Edit3,
    features: [
      "Write in your own words - Khud ke alfaaz mein likhein",
      "Upload as PDF or images - PDF ya images upload karein",
      "Quality check by team - Team quality check karti hai",
      "Revisions allowed - Dobara submit kar sakte hain",
    ],
  },
  {
    step: 6,
    title: "Get Paid!",
    titleUrdu: "Payment Lein!",
    description: "Once approved, earnings are added to your balance. Withdraw anytime!",
    descriptionUrdu: "Approve hone par balance mein add. Kabhi bhi withdraw karein!",
    icon: DollarSign,
    features: [
      "Instant balance credit - Fori balance add",
      "Withdraw to EasyPaisa - EasyPaisa mein withdraw",
      "24-48 hour processing - 24-48 ghante mein payment",
      "No hidden charges - Koi chupi fees nahi",
    ],
  },
];

export default function Tutorial() {
  const [activeStep, setActiveStep] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStep((current) => (current >= 6 ? 1 : current + 1));
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [isAutoPlaying]);

  const handleStepClick = (step: number) => {
    setActiveStep(step);
    setProgress(0);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setActiveStep((current) => (current >= 6 ? 1 : current + 1));
    setProgress(0);
  };

  const handlePrev = () => {
    setActiveStep((current) => (current <= 1 ? 6 : current - 1));
    setProgress(0);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    if (!isAutoPlaying) {
      setProgress(0);
    }
  };

  const resetTutorial = () => {
    setActiveStep(1);
    setProgress(0);
    setIsAutoPlaying(true);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Play className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Step-by-Step Tutorial</h1>
            </div>
          </div>
          <Link to="/plans">
            <Button className="btn-glow gap-2">
              Start Earning
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Intro Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Complete Guide - Mukammal Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Kaise <span className="text-primary">Earn</span> Karein?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Follow these 6 simple steps to start earning from home. 
            <span className="block text-sm mt-1">Ghar baithe in 6 asaan steps se earning shuru karein!</span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Animation Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <Card className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {activeStep}
                    </span>
                    {tutorialSteps[activeStep - 1].title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={handlePrev}>
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={toggleAutoPlay}>
                      {isAutoPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleNext}>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={resetTutorial}>
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {isAutoPlaying && (
                  <Progress value={progress} className="h-1 mt-2" />
                )}
              </CardHeader>
              <CardContent className="p-0">
                <TutorialAnimation activeStep={activeStep} />
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center p-4">
                <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">5 min</p>
                <p className="text-xs text-muted-foreground">Setup Time</p>
              </Card>
              <Card className="text-center p-4">
                <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">50K+</p>
                <p className="text-xs text-muted-foreground">Active Users</p>
              </Card>
              <Card className="text-center p-4">
                <DollarSign className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">Rs 52M+</p>
                <p className="text-xs text-muted-foreground">Total Paid</p>
              </Card>
            </div>
          </motion.div>

          {/* Steps Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-3"
          >
            {tutorialSteps.map((step) => (
              <VideoTutorialStep
                key={step.step}
                step={step.step}
                totalSteps={6}
                title={step.title}
                titleUrdu={step.titleUrdu}
                description={step.description}
                descriptionUrdu={step.descriptionUrdu}
                icon={step.icon}
                features={step.features}
                isActive={activeStep === step.step}
                onClick={() => handleStepClick(step.step)}
              />
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Card className="inline-block p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-2">Ready to Start?</h3>
            <p className="text-muted-foreground mb-4">
              Shuru karne ke liye tayyar hain?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/auth">
                <Button size="lg" className="btn-glow gap-2">
                  <UserPlus className="h-5 w-5" />
                  Create Account
                </Button>
              </Link>
              <Link to="/plans">
                <Button size="lg" variant="outline" className="gap-2">
                  <CreditCard className="h-5 w-5" />
                  View Plans
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
