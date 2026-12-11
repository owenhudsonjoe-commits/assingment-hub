import { motion } from "framer-motion";
import { Calculator, TrendingUp, Sparkles } from "lucide-react";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";

const plans = [
  { deposit: 500, dailyMin: 350, dailyMax: 700 },
  { deposit: 1000, dailyMin: 700, dailyMax: 1200 },
  { deposit: 2000, dailyMin: 1400, dailyMax: 2200 },
  { deposit: 5000, dailyMin: 3000, dailyMax: 4500 },
  { deposit: 10000, dailyMin: 6000, dailyMax: 9000 },
];

export const IncomeCalculator = () => {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const plan = plans[selectedIndex];
  
  const weeklyMin = plan.dailyMin * 7;
  const weeklyMax = plan.dailyMax * 7;
  const monthlyMin = plan.dailyMin * 30;
  const monthlyMax = plan.dailyMax * 30;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl p-8 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
            <Calculator className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Income Calculator</h3>
            <p className="text-sm text-muted-foreground">See your earning potential</p>
          </div>
        </div>

        {/* Deposit Slider */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-muted-foreground">Select Deposit Amount</span>
            <span className="text-2xl font-bold text-primary">Rs {plan.deposit.toLocaleString()}</span>
          </div>
          <Slider
            value={[selectedIndex]}
            onValueChange={(value) => setSelectedIndex(value[0])}
            max={4}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Rs 500</span>
            <span>Rs 10,000</span>
          </div>
        </div>

        {/* Earnings Display */}
        <div className="grid grid-cols-3 gap-4">
          <motion.div
            key={`daily-${selectedIndex}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background/50 rounded-xl p-4 text-center border border-border/50"
          >
            <p className="text-xs text-muted-foreground mb-1">Daily</p>
            <p className="text-lg font-bold text-foreground">
              Rs {plan.dailyMin.toLocaleString()}
            </p>
            <p className="text-xs text-primary">to Rs {plan.dailyMax.toLocaleString()}</p>
          </motion.div>

          <motion.div
            key={`weekly-${selectedIndex}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-background/50 rounded-xl p-4 text-center border border-border/50"
          >
            <p className="text-xs text-muted-foreground mb-1">Weekly</p>
            <p className="text-lg font-bold text-foreground">
              Rs {weeklyMin.toLocaleString()}
            </p>
            <p className="text-xs text-primary">to Rs {weeklyMax.toLocaleString()}</p>
          </motion.div>

          <motion.div
            key={`monthly-${selectedIndex}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl p-4 text-center border border-primary/30"
          >
            <p className="text-xs text-muted-foreground mb-1">Monthly</p>
            <p className="text-lg font-bold text-primary">
              Rs {monthlyMin.toLocaleString()}
            </p>
            <p className="text-xs text-primary">to Rs {monthlyMax.toLocaleString()}</p>
          </motion.div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <TrendingUp className="h-4 w-4 text-green-500" />
          <span>Potential ROI: <strong className="text-green-500">{((plan.dailyMax * 30 / plan.deposit) * 100).toFixed(0)}%</strong> monthly</span>
        </div>
      </div>
    </motion.div>
  );
};
