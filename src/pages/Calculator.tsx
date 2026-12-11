import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calculator as CalcIcon, TrendingUp } from "lucide-react";
import { IncomeCalculator } from "@/components/IncomeCalculator";
import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function Calculator() {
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
              <CalcIcon className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Income Calculator</h1>
            </div>
          </div>
          <Link to="/plans">
            <Button className="btn-glow gap-2">
              <TrendingUp className="h-4 w-4" />
              Start Earning
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Earning Potential</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
            Calculate Your <span className="text-primary">Income</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See how much you can earn based on your deposit amount and work consistency
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          <IncomeCalculator />
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-primary mb-2">Rs 350</p>
            <p className="text-sm text-muted-foreground">Minimum Daily Earning</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-primary mb-2">Rs 9,000</p>
            <p className="text-sm text-muted-foreground">Maximum Daily Earning</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-primary mb-2">70%</p>
            <p className="text-sm text-muted-foreground">Average ROI</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}