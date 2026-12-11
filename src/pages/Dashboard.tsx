import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Wallet, 
  FileText, 
  Users, 
  TrendingUp, 
  LogOut, 
  Copy, 
  Check,
  DollarSign,
  Clock,
  AlertCircle,
  Home,
  CreditCard,
  MessageSquare,
  BarChart3,
  Info,
  Shield,
  FileCheck,
  Activity,
  HelpCircle,
  Calculator,
  Trophy,
  Gift,
  Play,
  ImageIcon
} from "lucide-react";
import { toast } from "sonner";
import { LiveNotifications } from "@/components/LiveNotifications";
import { UserMilestones } from "@/components/UserMilestones";
import { QuickStats } from "@/components/QuickStats";
import { RomanUrduFeedback } from "@/components/RomanUrduFeedback";
import { LiveEarningsTicker } from "@/components/LiveEarningsTicker";
import { TopEarnersLeaderboard } from "@/components/TopEarnersLeaderboard";

import { ThemeToggle } from "@/components/ThemeToggle";
import { motion } from "framer-motion";
import { DailyRewardBanner } from "@/components/DailyRewardBanner";
import { SuperDuperPlanPopup } from "@/components/SuperDuperPlanPopup";


interface Assignment {
  id: string;
  title: string;
  topic: string;
  page_count: number;
  earning_amount: number;
  deadline: string;
  is_completed: boolean;
}

interface Submission {
  id: string;
  status: string;
  created_at: string;
  assignment_id: string;
}

// Demo account hardcoded stats
const DEMO_STATS = {
  balance: 76123,
  pending: 7,
  completed: 104,
  referrals: 77,
  streak: 92,
  weeklyEarnings: 45000,
  todayEarnings: 3200,
  totalEarnings: 76123,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, profile, signOut, refreshProfile, loading, isDemoUser } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [referralCount, setReferralCount] = useState(isDemoUser ? DEMO_STATS.referrals : 0);
  const [copied, setCopied] = useState(false);
  const [hasSubmittedFirst, setHasSubmittedFirst] = useState(isDemoUser ? true : false);
  const [totalEarnings, setTotalEarnings] = useState(isDemoUser ? DEMO_STATS.totalEarnings : 0);
  const [todayEarnings, setTodayEarnings] = useState(isDemoUser ? DEMO_STATS.todayEarnings : 0);
  const [weeklyEarnings, setWeeklyEarnings] = useState(isDemoUser ? DEMO_STATS.weeklyEarnings : 0);
  const [dailyStreak, setDailyStreak] = useState(isDemoUser ? DEMO_STATS.streak : 0);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && !isDemoUser) {
      fetchData();
    }
  }, [user, isDemoUser]);

  const fetchData = async () => {
    if (!user || isDemoUser) return;

    // Fetch assignments
    const { data: assignmentsData } = await supabase
      .from("assignments")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (assignmentsData) {
      setAssignments(assignmentsData);
      
      // Calculate total earnings from completed assignments
      const completed = assignmentsData.filter(a => a.is_completed);
      const earnings = completed.reduce((sum, a) => sum + a.earning_amount, 0);
      setTotalEarnings(earnings);
      
      // Calculate today's earnings (completed assignments from today)
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayCompleted = completed.filter(a => {
        const createdAt = new Date(a.created_at || '');
        return createdAt >= today && a.is_completed;
      });
      const todayTotal = todayCompleted.reduce((sum, a) => sum + a.earning_amount, 0);
      setTodayEarnings(todayTotal);
      
      // Calculate weekly earnings (last 7 days)
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      weekAgo.setHours(0, 0, 0, 0);
      const weeklyCompleted = completed.filter(a => {
        const createdAt = new Date(a.created_at || '');
        return createdAt >= weekAgo && a.is_completed;
      });
      const weeklyTotal = weeklyCompleted.reduce((sum, a) => sum + a.earning_amount, 0);
      setWeeklyEarnings(weeklyTotal);
      
      // Calculate daily streak (consecutive days with completed assignments)
      const uniqueDays = new Set<string>();
      completed.forEach(a => {
        if (a.created_at) {
          const date = new Date(a.created_at).toDateString();
          uniqueDays.add(date);
        }
      });
      
      let streak = 0;
      const checkDate = new Date();
      checkDate.setHours(0, 0, 0, 0);
      
      // Check consecutive days starting from today or yesterday
      const todayStr = checkDate.toDateString();
      const yesterdayDate = new Date(checkDate);
      yesterdayDate.setDate(yesterdayDate.getDate() - 1);
      const yesterdayStr = yesterdayDate.toDateString();
      
      // Start counting from today if there's activity, otherwise from yesterday
      if (uniqueDays.has(todayStr)) {
        streak = 1;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (uniqueDays.has(yesterdayStr)) {
        streak = 1;
        checkDate.setDate(checkDate.getDate() - 2);
      }
      
      // Count consecutive days
      while (uniqueDays.has(checkDate.toDateString()) && streak < 30) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      }
      
      setDailyStreak(streak);
    }

    // Fetch submissions
    const { data: submissionsData } = await supabase
      .from("submissions")
      .select("*")
      .eq("user_id", user.id);

    if (submissionsData) {
      setSubmissions(submissionsData);
      // Check if user has submitted at least one assignment that's approved
      const approvedSubmission = submissionsData.find(s => s.status === "approved");
      setHasSubmittedFirst(!!approvedSubmission);
    }

    // Fetch referral count
    const { count } = await supabase
      .from("referrals")
      .select("*", { count: "exact", head: true })
      .eq("referrer_id", user.id);

    setReferralCount(count || 0);

    await refreshProfile();
  };

  const copyReferralCode = async () => {
    if (profile?.referral_code) {
      await navigator.clipboard.writeText(profile.referral_code);
      setCopied(true);
      toast.success("Referral code copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  const pendingAssignments = isDemoUser
    ? Array(DEMO_STATS.pending).fill({ id: "demo", title: "Demo Task", is_completed: false, earning_amount: 0, page_count: 0, deadline: "", topic: "" })
    : assignments.filter(a => !a.is_completed);
  const completedAssignments = isDemoUser
    ? Array(DEMO_STATS.completed).fill({ id: "demo-done", title: "Completed Task", is_completed: true, earning_amount: 0, page_count: 0, deadline: "", topic: "" })
    : assignments.filter(a => a.is_completed);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* One-time Super Duper Plan popup for new signups */}
      <SuperDuperPlanPopup />

      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Assign Earn</h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="text-muted-foreground hidden sm:inline">
              Welcome, {profile?.name}
            </span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Quick Navigation Shortcuts */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-x-auto pb-2"
        >
          <div className="flex gap-2 min-w-max">
            <Link to="/">
              <Button variant="outline" size="sm" className="gap-2">
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
            <Link to="/plans">
              <Button variant="outline" size="sm" className="gap-2">
                <CreditCard className="h-4 w-4" />
                Plans
              </Button>
            </Link>
            <Link to="/assignments">
              <Button variant="outline" size="sm" className="gap-2">
                <FileText className="h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Link to="/earnings">
              <Button variant="outline" size="sm" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Earnings
              </Button>
            </Link>
            <Link to="/live-earnings">
              <Button variant="outline" size="sm" className="gap-2 border-green-500/50 text-green-500 hover:bg-green-500/10">
                <Activity className="h-4 w-4" />
                Live Earnings
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="outline" size="sm" className="gap-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10">
                <Trophy className="h-4 w-4" />
                Leaderboard
              </Button>
            </Link>
            <Link to="/calculator">
              <Button variant="outline" size="sm" className="gap-2">
                <Calculator className="h-4 w-4" />
                Calculator
              </Button>
            </Link>
            <Link to="/rewards">
              <Button variant="outline" size="sm" className="gap-2 border-purple-500/50 text-purple-500 hover:bg-purple-500/10">
                <Gift className="h-4 w-4" />
                Rewards
              </Button>
            </Link>
            <Link to="/faq">
              <Button variant="outline" size="sm" className="gap-2">
                <HelpCircle className="h-4 w-4" />
                FAQ
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button variant="outline" size="sm" className="gap-2">
                <Play className="h-4 w-4" />
                How It Works
              </Button>
            </Link>
            <Link to="/withdraw">
              <Button variant="outline" size="sm" className="gap-2">
                <Wallet className="h-4 w-4" />
                Withdraw
              </Button>
            </Link>
            <Link to="/referrals">
              <Button variant="outline" size="sm" className="gap-2">
                <Users className="h-4 w-4" />
                Referrals
              </Button>
            </Link>
            <Link to="/feedbacks">
              <Button variant="outline" size="sm" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Feedbacks
              </Button>
            </Link>
            <Link to="/payment-proofs">
              <Button variant="outline" size="sm" className="gap-2 border-green-500/50 text-green-500 hover:bg-green-500/10">
                <ImageIcon className="h-4 w-4" />
                Payment Proofs
              </Button>
            </Link>
            <Link to="/tutorial">
              <Button variant="outline" size="sm" className="gap-2 border-primary/50 text-primary hover:bg-primary/10">
                <Play className="h-4 w-4" />
                Tutorial
              </Button>
            </Link>
            <Link to="/approval">
              <Button variant="outline" size="sm" className="gap-2 border-green-500/50 text-green-500 hover:bg-green-500/10">
                <Shield className="h-4 w-4" />
                FBR & SECP Approval
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="sm" className="gap-2">
                <Info className="h-4 w-4" />
                About
              </Button>
            </Link>
            <Link to="/privacy-policy">
              <Button variant="outline" size="sm" className="gap-2">
                <Shield className="h-4 w-4" />
                Privacy
              </Button>
            </Link>
            <Link to="/terms-of-service">
              <Button variant="outline" size="sm" className="gap-2">
                <FileCheck className="h-4 w-4" />
                Terms
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Daily Reward Banner */}
        <DailyRewardBanner />

        {/* Roman Urdu Feedback */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <RomanUrduFeedback />
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <QuickStats 
            todayEarnings={todayEarnings}
            weeklyEarnings={weeklyEarnings}
            pendingCount={pendingAssignments.length}
            streak={dailyStreak}
          />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-primary to-cyber-gold p-2 rounded-lg">
                  <Wallet className="h-5 w-5 text-background" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Balance</p>
                  <p className="text-xl font-bold text-primary">Rs {isDemoUser ? DEMO_STATS.balance.toLocaleString() : (profile?.balance?.toLocaleString() || 0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-background" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-xl font-bold">{pendingAssignments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-2 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-background" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-xl font-bold">{completedAssignments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-background" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Referrals</p>
                  <p className="text-xl font-bold">{referralCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button 
              onClick={() => navigate("/plans")}
              className="w-full h-20 text-lg font-semibold bg-gradient-to-r from-primary via-primary to-cyber-gold hover:from-primary/90 hover:to-cyber-gold/90 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300"
            >
              <DollarSign className="mr-3 h-6 w-6" />
              Select Plan
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button 
              variant="outline"
              onClick={() => navigate("/assignments")}
              className="w-full h-20 text-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
            >
              <FileText className="mr-3 h-6 w-6" />
              View Assignments
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: profile?.first_withdraw_unlocked ? 1.05 : 1, y: profile?.first_withdraw_unlocked ? -5 : 0 }}
            whileTap={{ scale: profile?.first_withdraw_unlocked ? 0.98 : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {profile?.first_withdraw_unlocked ? (
              <Button 
                variant="outline"
                onClick={() => navigate("/withdraw")}
                className="w-full h-20 text-lg font-semibold border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-background shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300"
              >
                <Wallet className="mr-3 h-6 w-6" />
                Withdraw
              </Button>
            ) : (
              <Button 
                variant="outline"
                disabled
                className="w-full h-20 text-lg font-semibold opacity-50 cursor-not-allowed"
              >
                <Clock className="mr-3 h-6 w-6" />
                Withdraw (Locked)
              </Button>
            )}
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button 
              variant="secondary"
              onClick={() => navigate("/referrals")}
              className="w-full h-20 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-background shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300"
            >
              <Users className="mr-3 h-6 w-6" />
              Refer & Earn
            </Button>
          </motion.div>
        </motion.div>

        {/* Referral Code Card */}
        <Card className="mb-8 border-primary/30 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg">Your Referral Code</h3>
                <p className="text-muted-foreground text-sm">Share this code and earn Rs 500 for each signup!</p>
              </div>
              <div className="flex items-center gap-2">
                <code className="bg-background px-4 py-2 rounded-lg text-lg font-mono font-bold text-primary">
                  {profile?.referral_code || "Loading..."}
                </code>
                <Button size="icon" variant="outline" onClick={copyReferralCode}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <UserMilestones 
                completedAssignments={completedAssignments.length}
                totalEarnings={totalEarnings}
                referralCount={referralCount}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Assignments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Recent Assignments</CardTitle>
              <CardDescription>Your latest assignment work</CardDescription>
            </CardHeader>
            <CardContent>
              {assignments.length === 0 ? (
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No assignments yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Select any free plan to get started
                  </p>
                  <Button onClick={() => navigate("/plans")} className="mt-4">
                    View Plans
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {assignments.slice(0, 5).map((assignment) => (
                    <div
                      key={assignment.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/assignments/${assignment.id}`)}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium line-clamp-1">{assignment.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {assignment.page_count} pages • Rs {assignment.earning_amount}
                        </p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        assignment.is_completed 
                          ? "bg-primary/10 text-primary" 
                          : "bg-warning/10 text-warning"
                      }`}>
                        {assignment.is_completed ? "Completed" : "Pending"}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Live Earnings & Leaderboard Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-500" />
              Live Activity
            </h3>
            <Link to="/live-earnings">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <TrendingUp className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <LiveEarningsTicker />
            <TopEarnersLeaderboard />
          </div>
        </motion.div>
      </main>
      <LiveNotifications />
    </div>
  );
}
