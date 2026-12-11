import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Users, DollarSign, FileText, Award, ChevronRight, Play } from "lucide-react";
import { WhyJoinUs } from "@/components/WhyJoinUs";
import { TrustSeals } from "@/components/TrustSeals";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const steps = [
  {
    step: "01",
    title: "Create Account",
    description: "Sign up in 30 seconds with your basic details. Email aur phone number se account banayein.",
    icon: Users,
  },
  {
    step: "02",
    title: "Select Plan",
    description: "Choose an earning plan that fits your goals. Rs 500 se Rs 10,000 tak ke plans available hain.",
    icon: DollarSign,
  },
  {
    step: "03",
    title: "Complete Work",
    description: "Submit your assignments before deadline. AI-generated assignments milenge jo complete karne hain.",
    icon: FileText,
  },
  {
    step: "04",
    title: "Get Paid",
    description: "Receive earnings directly to your account. 24-48 hours mein payment milti hai.",
    icon: Award,
  },
];

export default function HowItWorks() {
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
              <h1 className="text-xl font-bold">How It Works</h1>
            </div>
          </div>
          <Link to="/plans">
            <Button className="btn-glow gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Start earning in just 4 simple steps. No experience required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="glass rounded-2xl p-6 h-full card-hover">
                <div className="text-5xl font-bold text-primary/20 mb-4">{step.step}</div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
              {index < 3 && (
                <ChevronRight className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 text-primary/40 -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Why Join Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <WhyJoinUs />
        </motion.div>

        {/* Trust Seals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <TrustSeals />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center py-8"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Earning?</h3>
          <Link to="/plans">
            <Button size="lg" className="btn-glow">
              Choose Your Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}