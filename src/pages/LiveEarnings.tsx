import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp, Activity, Wallet, Sparkles, DollarSign } from "lucide-react";
import { TopEarnersLeaderboard } from "@/components/TopEarnersLeaderboard";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useLiveNotifications } from "@/contexts/LiveNotificationsContext";

const formatTimeAgo = (date: Date) => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 120) return "1 min ago";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} mins ago`;
  return `${Math.floor(seconds / 3600)} hrs ago`;
};

export default function LiveEarnings() {
  const { allNotifications } = useLiveNotifications();
  
  // Filter only earnings and withdrawals
  const earningsAndWithdrawals = allNotifications.filter(
    n => n.type === "earning" || n.type === "withdraw"
  );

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
              <Activity className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Live Earnings</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Live Activity</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
            Watch Users <span className="text-primary">Earning Now</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real-time earnings from our community members across Pakistan
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Live Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="glass rounded-2xl p-4 border border-primary/20 overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-green-500 text-sm font-semibold">LIVE</span>
                </div>
              <span className="text-muted-foreground text-sm">Earnings & Withdrawals</span>
              </div>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                <AnimatePresence mode="popLayout">
                  {earningsAndWithdrawals.slice(0, 15).map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -50, height: 0 }}
                      animate={{ opacity: 1, x: 0, height: "auto" }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className={`flex items-center justify-between p-3 bg-card/50 rounded-lg border ${
                        item.isBigAmount 
                          ? "border-yellow-500/50 ring-1 ring-yellow-500/20" 
                          : "border-border/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                          item.isBigAmount 
                            ? "from-yellow-400 to-amber-600" 
                            : item.type === "withdraw" 
                              ? "from-emerald-500 to-green-600"
                              : "from-primary to-primary/60"
                        } flex items-center justify-center text-white shadow-lg ${
                          item.isBigAmount ? "animate-pulse" : ""
                        }`}>
                          {item.isBigAmount ? (
                            <Sparkles className="h-4 w-4" />
                          ) : item.type === "withdraw" ? (
                            <Wallet className="h-4 w-4" />
                          ) : (
                            <DollarSign className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-foreground">{item.name}</p>
                            <span className="text-xs text-muted-foreground">from {item.city}</span>
                            {item.isBigAmount && (
                              <span className="text-yellow-500">🎉</span>
                            )}
                          </div>
                          <p className={`text-xs ${item.isBigAmount ? "text-yellow-600 dark:text-yellow-400" : "text-muted-foreground"}`}>
                            {item.type === "withdraw" ? (
                              <>withdrew <span className="font-bold text-green-500">Rs {item.amount?.toLocaleString()}</span> via {item.paymentMethod}</>
                            ) : (
                              <>earned <span className="font-bold text-green-500">Rs {item.amount?.toLocaleString()}</span> from assignment</>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-muted-foreground">{formatTimeAgo(item.timestamp)}</span>
                        <span className="relative flex h-2 w-2">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            item.isBigAmount ? "bg-yellow-500" : "bg-primary"
                          }`}></span>
                          <span className={`relative inline-flex rounded-full h-2 w-2 ${
                            item.isBigAmount ? "bg-yellow-500" : "bg-primary"
                          }`}></span>
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TopEarnersLeaderboard />
          </motion.div>
        </div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="glass rounded-xl p-6 text-center">
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-primary">Rs 2.5M+</p>
            <p className="text-sm text-muted-foreground">Total Paid Today</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <Activity className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">1,247</p>
            <p className="text-sm text-muted-foreground">Active Users</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-primary">Rs 9,000</p>
            <p className="text-sm text-muted-foreground">Highest Today</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <Activity className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">15,847</p>
            <p className="text-sm text-muted-foreground">Total Members</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
