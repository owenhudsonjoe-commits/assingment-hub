import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2, CheckCircle, Zap, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { ReferralBonusCard } from "@/components/ReferralBonusCard";

interface Plan {
  id: string;
  name: string;
  deposit_amount: number;
  daily_pages_min: number;
  daily_pages_max: number;
}

export default function Deposit() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [activating, setActivating] = useState(false);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (planId) {
      if (planId === "super-duper") {
        setPlan({
          id: "super-duper",
          name: "Super Duper Plan",
          deposit_amount: 0,
          daily_pages_min: 5,
          daily_pages_max: 7,
        });
      } else {
        fetchPlan();
      }
    }
  }, [planId]);

  const fetchPlan = async () => {
    const { data, error } = await supabase
      .from("plans")
      .select("*")
      .eq("id", planId)
      .single();

    if (error || !data) {
      toast.error("Plan not found");
      navigate("/plans");
    } else {
      setPlan({ ...data, deposit_amount: 0 });
    }
  };

  const handleActivateFree = async () => {
    if (!user || !plan || activating) return;
    setActivating(true);

    try {
      const pageCount =
        Math.floor(Math.random() * (plan.daily_pages_max - plan.daily_pages_min + 1)) +
        plan.daily_pages_min;

      const { error: assignmentError } = await supabase.functions.invoke("generate-assignment", {
        body: {
          planId: plan.id,
          userId: user.id,
          pageCount,
        },
      });

      if (assignmentError) {
        throw assignmentError;
      }

      setActivated(true);
      toast.success("Plan activated free of cost! Assignment generated.");
      setTimeout(() => {
        navigate("/assignments");
      }, 1500);
    } catch (error) {
      console.error("Activation error:", error);
      toast.error("Failed to activate plan. Please try again.");
    } finally {
      setActivating(false);
    }
  };

  if (loading || !plan) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/plans")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-primary">Activate Plan</h1>
            <p className="text-sm text-muted-foreground">{plan.name}</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-lg mx-auto">
          {!activated ? (
            <>
              <Card className="mb-6 border-primary/30 bg-primary/5">
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl font-bold text-primary">
                    FREE (Rs 0)
                  </CardTitle>
                  <CardDescription>
                    No payment or deposit required to start {plan.name}
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="mb-6 border-green-500/30 bg-green-500/5">
                <CardContent className="py-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="font-semibold text-green-700 dark:text-green-400">
                        100% Free Activation
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Start {plan.name} immediately with zero cost and receive your assignment right away
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ready to Start?</CardTitle>
                  <CardDescription>
                    Daily Pages: {plan.daily_pages_min}–{plan.daily_pages_max} pages
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <p>Plan cost: <strong>Rs 0 (Free)</strong></p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <p>Instant assignment generation after activation</p>
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    onClick={handleActivateFree}
                    disabled={activating}
                  >
                    {activating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Activating Plan...
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2 h-4 w-4" />
                        Start {plan.name} Free
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="text-center border-green-500/30">
              <CardContent className="py-12">
                <div className="bg-green-500 text-white p-6 rounded-full mb-6 inline-block">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-bold mb-2 text-green-600 dark:text-green-400">
                  Plan Activated!
                </h2>
                <p className="text-muted-foreground mb-4">
                  Your assignment is ready. Redirecting to Assignments...
                </p>
                <ReferralBonusCard userId={user?.id} />
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}