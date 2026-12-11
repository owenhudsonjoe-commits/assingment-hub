import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Check, FileText, Wallet, Star, Shield, Clock, Users, Sparkles, Gift, Zap, TrendingUp, Crown, Flame, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { LiveNotifications } from "@/components/LiveNotifications";
import { motion } from "framer-motion";

// ── Super Duper Plan — hardcoded so it always appears regardless of DB state ──
const SUPER_DUPER_FEATURES = [
  "5–7 assignment pages per day",
  "Daily earnings: Rs 1,700 – Rs 2,100",
  "Fastest earnings growth plan",
  "Priority support & assignments",
  "Exclusive streak bonuses unlocked",
  "Most popular among top earners",
];

interface Plan {
  id: string;
  name: string;
  deposit_amount: number;
  daily_pages_min: number;
  daily_pages_max: number;
  daily_earning_min: number;
  daily_earning_max: number;
}


const regularPlanColors = [
  "from-primary/10 to-primary/5 border-primary/30",
  "from-primary/20 to-primary/10 border-primary/40",
  "from-primary/30 to-primary/15 border-primary/50",
  // index 3 → Gold Plan
  "from-amber-900/50 via-yellow-900/30 to-amber-950/40 border-amber-500/50",
  // index 4 → Diamond Plan
  "from-blue-900/50 via-blue-800/30 to-indigo-950/40 border-blue-500/50",
];

// Per-index plan overrides (0-based, sorted by deposit_amount asc)
const PLAN_OVERRIDES: Record<number, { label: string; iconColor: string; priceColor: string; btnClass: string; badge?: string }> = {
  3: {
    label:      "Gold Plan",
    iconColor:  "bg-gradient-to-br from-amber-400 to-yellow-600",
    priceColor: "text-amber-400",
    btnClass:   "bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold shadow-md shadow-amber-500/30",
    badge:      "🥇 GOLD",
  },
  4: {
    label:      "Diamond Plan",
    iconColor:  "bg-gradient-to-br from-blue-400 to-indigo-600",
    priceColor: "text-blue-400",
    btnClass:   "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-md shadow-blue-500/30",
    badge:      "💎 DIAMOND",
  },
};

export default function Plans() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [activatingPlanId, setActivatingPlanId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    const { data, error } = await supabase
      .from("plans")
      .select("*")
      .eq("is_active", true)
      .order("daily_earning_min", { ascending: true });

    if (error) {
      toast.error("Failed to load plans");
    } else {
      setPlans(data || []);
    }
    setLoadingPlans(false);
  };

  const handleActivatePlan = async (planId: string, pagesMin: number, pagesMax: number) => {
    if (!user || activatingPlanId) return;
    setActivatingPlanId(planId);
    try {
      const pageCount = Math.floor(Math.random() * (pagesMax - pagesMin + 1)) + pagesMin;
      const { error } = await supabase.functions.invoke("generate-assignment", {
        body: {
          planId,
          userId: user.id,
          pageCount,
        },
      });
      if (error) throw error;
      toast.success("Plan activated free of cost! Your assignment is ready.");
      navigate("/assignments");
    } catch (err) {
      console.error("Plan activation error:", err);
      toast.error("Could not activate plan. Please try again.");
    } finally {
      setActivatingPlanId(null);
    }
  };


  if (loading || loadingPlans) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading plans...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-primary">Select a Plan</h1>
            <p className="text-sm text-muted-foreground">Choose your earning plan</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Earning Plans</h2>
            <p className="text-muted-foreground">
              All plans are 100% free of cost — pick any plan to start receiving assignments and earning!
            </p>
          </div>

          {/* ===== SUPER DUPER PLAN (hardcoded, always shown at top) ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-2"
          >
            {/* Badge row */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-black bg-yellow-500 text-black px-3 py-1 rounded-full shadow-lg shadow-yellow-500/40">
                <Crown className="h-3 w-3" /> MOST RECOMMENDED
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-black bg-orange-500 text-white px-3 py-1 rounded-full shadow-lg shadow-orange-500/40">
                <TrendingUp className="h-3 w-3" /> TRENDING
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-black bg-red-500 text-white px-3 py-1 rounded-full shadow-lg shadow-red-500/40">
                <Flame className="h-3 w-3" /> HOT
              </span>
            </div>

            {/* Animated pulse border */}
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-yellow-500/50"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            <Card
              className="relative overflow-hidden border-2 border-yellow-500/60 bg-gradient-to-br from-yellow-950/60 via-[#1a1200]/80 to-orange-950/40 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all cursor-pointer group ring-2 ring-yellow-500/20"
              onClick={() => handleActivatePlan("super-duper", 5, 7)}
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/6 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
              />

              <CardContent className="p-6 sm:p-8 relative">
                {/* Top row: icon + name + price */}
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Left: identity */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-2xl shadow-lg shadow-yellow-500/30">
                      <Zap className="h-7 w-7 text-black" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-2xl font-black text-yellow-300">Super Duper Plan</h3>
                        <span className="text-[10px] font-bold bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 px-2 py-0.5 rounded-full">
                          ⭐ TOP EARNER PICK
                        </span>
                      </div>
                      <p className="text-4xl font-black text-yellow-400 mt-1">FREE</p>
                      <p className="text-xs text-muted-foreground mt-1">Rs 0 • No payment required • Lifetime access</p>
                    </div>
                  </div>

                  {/* Middle: pages */}
                  <div className="md:text-center">
                    <div className="flex items-center gap-2 mb-1.5 md:justify-center">
                      <FileText className="h-4 w-4 text-yellow-400" />
                      <span className="font-semibold text-sm">Daily Pages</span>
                    </div>
                    <p className="text-3xl font-black text-foreground">5–7</p>
                    <p className="text-xs text-muted-foreground">pages/day</p>
                  </div>

                  {/* Right: earnings */}
                  <div className="md:text-right">
                    <div className="flex items-center gap-2 mb-1.5 md:justify-end">
                      <Check className="h-4 w-4 text-green-400" />
                      <span className="font-semibold text-sm">Daily Earning</span>
                    </div>
                    <p className="text-3xl font-black text-green-400">
                      Rs 1,700–2,100
                    </p>
                    <p className="text-xs text-green-400/70">highest earning plan</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

                {/* Feature checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                  {SUPER_DUPER_FEATURES.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-yellow-400 shrink-0" />
                      <span className="text-sm text-foreground/80">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Star rating + CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">Rated #1 by 2,400+ earners</span>
                  </div>
                  <Button
                    className="w-full sm:w-auto bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-black text-base px-8 h-12 gap-2 shadow-lg shadow-yellow-500/30 group-hover:scale-105 transition-transform"
                    disabled={!!activatingPlanId}
                    onClick={(e) => { e.stopPropagation(); handleActivatePlan("super-duper", 5, 7); }}
                  >
                    {activatingPlanId === "super-duper" ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Activating...</>
                    ) : (
                      <><Zap className="h-5 w-5" /> Activate Free</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* ===== REGULAR PLANS ===== */}
          <div className="grid gap-6">
            {plans.map((plan, index) => {
              const ov = PLAN_OVERRIDES[index];
              const displayName  = ov?.label      ?? plan.name;
              const iconClass    = ov?.iconColor   ?? "bg-primary text-primary-foreground";
              const priceClass   = ov?.priceColor  ?? "text-primary";
              const btnClass     = ov?.btnClass    ?? "";
              const colorClass   = regularPlanColors[index] ?? regularPlanColors[0];

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative"
                >
                  {/* Per-plan floating badge (Gold / Diamond) */}
                  {ov?.badge && (
                    <div className={`absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1 text-xs font-black rounded-full flex items-center gap-1 ${
                      index === 3
                        ? "bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-md shadow-amber-500/40"
                        : "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/40"
                    }`}>
                      {ov.badge}
                    </div>
                  )}

                  <Card
                    className={`bg-gradient-to-r ${colorClass} hover:shadow-lg transition-all cursor-pointer group ${
                      ov ? "ring-2 " + (index === 3 ? "ring-amber-500/40 shadow-lg shadow-amber-500/10" : "ring-blue-500/40 shadow-lg shadow-blue-500/10") : ""
                    }`}
                    onClick={() => handleActivatePlan(plan.id, plan.daily_pages_min, plan.daily_pages_max)}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className={`${iconClass} p-3 rounded-xl`}>
                            <Wallet className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className={`text-xl font-bold ${ov ? (index === 3 ? "text-amber-300" : "text-blue-300") : ""}`}>
                              {displayName}
                            </h3>
                            <p className={`text-3xl font-bold ${priceClass} mt-1`}>
                              FREE
                            </p>
                            <p className="text-xs text-muted-foreground">Rs 0 • Free of cost</p>
                          </div>
                        </div>

                        <div className="flex-1 md:text-center">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText className={`h-4 w-4 ${priceClass}`} />
                            <span className="font-medium">Daily Pages</span>
                          </div>
                          <p className="text-2xl font-bold">
                            {plan.daily_pages_min}–{plan.daily_pages_max}
                          </p>
                        </div>

                        <div className="md:text-right">
                          <div className="flex items-center gap-2 mb-2 md:justify-end">
                            <Check className={`h-4 w-4 ${priceClass}`} />
                            <span className="font-medium">Daily Earning</span>
                          </div>
                          <p className={`text-2xl font-bold ${priceClass}`}>
                            Rs {plan.daily_earning_min.toLocaleString()}–{plan.daily_earning_max.toLocaleString()}
                          </p>
                        </div>

                        <Button
                          className={`w-full md:w-auto group-hover:scale-105 transition-transform ${btnClass}`}
                          disabled={!!activatingPlanId}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleActivatePlan(plan.id, plan.daily_pages_min, plan.daily_pages_max);
                          }}
                        >
                          {activatingPlanId === plan.id ? (
                            <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Activating...</>
                          ) : (
                            "Start Free"
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* How It Works */}
          <Card className="mt-8 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Select any earning plan — 100% free of cost",
                "Activate your plan instantly with zero deposit required",
                "Receive your assignment automatically",
                "Complete and submit to earn money!",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p>{step}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
      <LiveNotifications />
    </div>
  );
}
