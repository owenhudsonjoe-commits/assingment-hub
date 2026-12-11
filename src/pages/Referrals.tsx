import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check, Users, Gift, Share2, Lock, Unlock } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface Transaction {
  id: string;
  amount: number;
  type: string;
  status: string;
  description: string | null;
  created_at: string;
}

export default function Referrals() {
  const navigate = useNavigate();
  const { user, profile, loading } = useAuth();
  const [copied, setCopied] = useState(false);
  const [referralBonus, setReferralBonus] = useState<Transaction | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchReferralBonus();
    }
  }, [user]);

  const fetchReferralBonus = async () => {
    if (!user) return;

    // Fetch referral bonus transaction
    const { data: transactions } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .eq("type", "Referral Bonus")
      .order("created_at", { ascending: false })
      .limit(1);

    if (transactions && transactions.length > 0) {
      setReferralBonus(transactions[0]);
    }

    // Check if bonus is unlocked (first_withdraw_unlocked)
    const { data: profileData } = await supabase
      .from("profiles")
      .select("first_withdraw_unlocked")
      .eq("user_id", user.id)
      .single();

    if (profileData) {
      setIsUnlocked(profileData.first_withdraw_unlocked || false);
    }
  };

  const copyReferralCode = async () => {
    if (profile?.referral_code) {
      await navigator.clipboard.writeText(profile.referral_code);
      setCopied(true);
      toast.success("Referral code copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const copyReferralLink = async () => {
    if (profile?.referral_code) {
      const link = `${window.location.origin}/auth?ref=${profile.referral_code}`;
      await navigator.clipboard.writeText(link);
      toast.success("Referral link copied!");
    }
  };

  const shareReferral = async () => {
    if (profile?.referral_code && navigator.share) {
      try {
        await navigator.share({
          title: "Join Assign Earn",
          text: `Join Assign Earn using my referral code and get Rs 500 bonus when you activate any plan! Use code: ${profile.referral_code}`,
          url: `${window.location.origin}/auth?ref=${profile.referral_code}`,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      copyReferralLink();
    }
  };

  if (loading) {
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
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-primary">Refer & Earn</h1>
            <p className="text-sm text-muted-foreground">Share your code & friends get Rs 500 bonus</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Referral Bonus Status Card */}
          {profile?.referred_by && (
            <Card className={`mb-6 ${referralBonus ? 'border-green-500/30 bg-green-500/5' : 'border-primary/20'}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-full ${referralBonus ? 'bg-green-500/20' : 'bg-muted'}`}>
                      <Gift className={`h-6 w-6 ${referralBonus ? 'text-green-500' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <p className="font-semibold">Your Referral Bonus</p>
                      {referralBonus ? (
                        <p className="text-2xl font-bold text-green-500">Rs 500</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">Activate any plan to claim your Rs 500 bonus</p>
                      )}
                    </div>
                  </div>
                  {referralBonus && (
                    <Badge variant={isUnlocked ? "default" : "secondary"} className="flex items-center gap-1">
                      {isUnlocked ? (
                        <>
                          <Unlock className="h-3 w-3" />
                          Unlocked
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3" />
                          Locked
                        </>
                      )}
                    </Badge>
                  )}
                </div>
                {referralBonus && !isUnlocked && (
                  <p className="text-xs text-muted-foreground mt-3">
                    Complete & get your first assignment approved to unlock this bonus for withdrawal.
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Referral Code Card */}
          <Card className="mb-8 border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle>Your Referral Code</CardTitle>
              <CardDescription>
                Share this code with friends. They'll get Rs 500 bonus after their first deposit!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-background px-4 py-3 rounded-lg text-2xl font-mono font-bold text-primary text-center">
                  {profile?.referral_code || "Loading..."}
                </code>
                <Button size="icon" variant="outline" onClick={copyReferralCode}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" onClick={copyReferralLink}>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Link
                </Button>
                <Button className="flex-1" variant="outline" onClick={shareReferral}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* How it works */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>Join using a referral and get Rs 500 bonus after activating any plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <p className="font-medium">Sign Up with Referral Code</p>
                  <p className="text-sm text-muted-foreground">Create an account using a friend's referral code</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <p className="font-medium">Activate Any Plan</p>
                  <p className="text-sm text-muted-foreground">Deposit for any plan (Rs 500, 1000, 2000, 5000, or 10000)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                <div>
                  <p className="font-medium">Get Rs 500 Bonus</p>
                  <p className="text-sm text-muted-foreground">Bonus is credited to your wallet (locked until first assignment approval)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">4</div>
                <div>
                  <p className="font-medium">Unlock & Withdraw</p>
                  <p className="text-sm text-muted-foreground">Submit your first assignment and get it approved to unlock the bonus</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Share your code section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Invite Friends
              </CardTitle>
              <CardDescription>When your friends sign up and deposit using your code, they get Rs 500 bonus!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <p className="text-lg font-semibold mb-2">Share the love!</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Your friends get Rs 500 bonus on their first deposit
                </p>
                <Button onClick={shareReferral} className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Share Your Referral Code
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
