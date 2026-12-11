import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Sparkles } from "lucide-react";

interface Earning {
  id: number;
  name: string;
  amount: number;
  city: string;
  timeAgo: string;
  isBigAmount?: boolean;
}

const pakistaniNames = [
  "Ahmed K.", "Fatima S.", "Ali R.", "Ayesha M.", "Hassan T.",
  "Zainab A.", "Usman Q.", "Maryam H.", "Bilal N.", "Sara K.",
  "Imran A.", "Hina P.", "Tariq M.", "Nadia S.", "Kamran R.",
  "Sana A.", "Faisal K.", "Asma T.", "Waqar H.", "Rabia M.",
  "Junaid S.", "Amina K.", "Shoaib A.", "Kiran N.", "Adnan R."
];

const pakistaniCities = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala",
  "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Abbottabad"
];

const generateRandomEarning = (id: number): Earning => {
  const isBigAmount = Math.random() < 0.15; // 15% chance for big amount
  const baseAmount = isBigAmount 
    ? Math.floor(Math.random() * 5000) + 3000 // 3000-8000 for big
    : Math.floor(Math.random() * 800) + 200;  // 200-1000 for normal
  
  return {
    id,
    name: pakistaniNames[Math.floor(Math.random() * pakistaniNames.length)],
    amount: baseAmount,
    city: pakistaniCities[Math.floor(Math.random() * pakistaniCities.length)],
    timeAgo: "just now",
    isBigAmount
  };
};

export const LiveEarningsTicker = () => {
  const [earnings, setEarnings] = useState<Earning[]>(() => 
    Array.from({ length: 5 }, (_, i) => generateRandomEarning(i))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setEarnings(prev => {
        const newEarning = generateRandomEarning(Date.now());
        const updated = prev.map(e => ({
          ...e,
          timeAgo: e.timeAgo === "just now" ? "1 min ago" : 
                   e.timeAgo === "1 min ago" ? "2 mins ago" : 
                   e.timeAgo === "2 mins ago" ? "3 mins ago" : e.timeAgo
        }));
        return [newEarning, ...updated.slice(0, 4)];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-2xl p-4 border border-primary/20 overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-green-500 text-sm font-semibold">LIVE</span>
        </div>
        <span className="text-muted-foreground text-sm">Real-time earnings</span>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {earnings.map((earning) => (
            <motion.div
              key={earning.id}
              initial={{ opacity: 0, x: -50, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`flex items-center justify-between p-3 bg-card/50 rounded-lg border ${
                earning.isBigAmount 
                  ? "border-yellow-500/50 ring-1 ring-yellow-500/20" 
                  : "border-border/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                  earning.isBigAmount 
                    ? "from-yellow-400 to-amber-600" 
                    : "from-primary to-primary/60"
                } flex items-center justify-center text-primary-foreground text-sm font-bold ${
                  earning.isBigAmount ? "animate-pulse" : ""
                }`}>
                  {earning.isBigAmount ? (
                    <Sparkles className="h-4 w-4 text-white" />
                  ) : (
                    earning.name.charAt(0)
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-medium text-foreground">{earning.name}</p>
                    {earning.isBigAmount && <span>🎉</span>}
                  </div>
                  <p className="text-xs text-muted-foreground">{earning.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{earning.timeAgo}</span>
                <div className={`flex items-center gap-1 font-bold ${
                  earning.isBigAmount ? "text-yellow-500" : "text-green-500"
                }`}>
                  <TrendingUp className="h-4 w-4" />
                  <span>+Rs {earning.amount.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
