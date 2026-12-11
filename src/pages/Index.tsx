import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  FileText, 
  DollarSign, 
  Users, 
  CheckCircle, 
  Shield, 
  Zap, 
  TrendingUp,
  Clock,
  Award,
  Sparkles,
  ChevronRight,
  Play
} from "lucide-react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { LiveNotifications } from "@/components/LiveNotifications";
import { TrustStats, TrustBadges, Testimonials } from "@/components/TrustIndicators";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { LiveEarningsTicker } from "@/components/LiveEarningsTicker";
import { LimitedTimeOffer } from "@/components/LimitedTimeOffer";
import { TopEarnersLeaderboard } from "@/components/TopEarnersLeaderboard";
import { AchievementBadges } from "@/components/AchievementBadges";
import { DailyRewards } from "@/components/DailyRewards";
import { SocialProofBanner } from "@/components/SocialProofBanner";
import { WhyJoinUs } from "@/components/WhyJoinUs";
import { IncomeCalculator } from "@/components/IncomeCalculator";
import { BeginnerBonus } from "@/components/BeginnerBonus";
import { UrgencyCounter } from "@/components/UrgencyCounter";
import { TrustSeals } from "@/components/TrustSeals";
import { FAQSection } from "@/components/FAQSection";
import { ReferralLeaderboard } from "@/components/ReferralLeaderboard";
import { Footer } from "@/components/Footer";
import { PaymentProofGallery } from "@/components/PaymentProofGallery";
import { TutorialPreview } from "@/components/TutorialPreview";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, FileCheck, Lock, Eye } from "lucide-react";
const plans = [
  { deposit: 500, pages: "1-2", earning: "350-700", popular: false },
  { deposit: 1000, pages: "4-5", earning: "700-1,200", popular: false },
  { deposit: 1500, pages: "6-8", earning: "1,500-2,500", popular: true },
  { deposit: 2000, pages: "7-9", earning: "1,400-2,200", popular: false },
  { deposit: 5000, pages: "12-15", earning: "3,000-4,500", popular: false },
  { deposit: 10000, pages: "20-25", earning: "6,000-9,000", popular: false },
];

const features = [
  {
    icon: Zap,
    title: "Instant Assignments",
    description: "Get AI-generated assignments within seconds after selecting your free plan",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "100% secure Easypaisa payments with screenshot verification",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Our team is available round the clock to assist you",
  },
  {
    icon: TrendingUp,
    title: "Growing Community",
    description: "Join 15,000+ Pakistanis already earning from home",
  },
];

const steps = [
  {
    step: "01",
    title: "Create Account",
    description: "Sign up in 30 seconds with your basic details",
    icon: Users,
  },
  {
    step: "02",
    title: "Select Plan",
    description: "Choose an earning plan that fits your goals",
    icon: DollarSign,
  },
  {
    step: "03",
    title: "Complete Work",
    description: "Submit your assignments before deadline",
    icon: FileText,
  },
  {
    step: "04",
    title: "Get Paid",
    description: "Receive earnings directly to your account",
    icon: Award,
  },
];

export default function Index() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden dark">
      <AnimatedBackground />
      <LiveNotifications />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Assign<span className="text-primary">Earn</span></span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => navigate("/earnings")}>Earnings</Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/feedbacks")}>Feedbacks</Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/about")}>About</Button>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/auth")}
              className="hidden sm:inline-flex"
            >
              Login
            </Button>
            <Button 
              onClick={() => navigate("/auth")}
              className="btn-glow"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
              <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary mb-4"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>15,847+ Users Earning Daily</span>
            </motion.div>
            

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-foreground">Earn Money by</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary to-primary/60 bg-clip-text text-transparent">
                Completing Assignments
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Pakistan's #1 trusted assignment earning platform. Join thousands of users earning 
              <span className="text-primary font-semibold"> Rs 350 - Rs 9,000 daily </span>
              from the comfort of their home.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg"
                onClick={() => navigate("/auth")}
                className="text-lg px-8 py-6 btn-glow group"
              >
                Start Earning Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/10"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Badges */}
            <TrustBadges />
          </motion.div>
        </div>
      </header>

      {/* Social Proof Banner */}
      <SocialProofBanner />

      {/* Urgency Counter */}
      <section className="py-4 relative">
        <div className="container mx-auto px-4">
          <UrgencyCounter />
        </div>
      </section>

      {/* Limited Time Offer + Beginner Bonus */}
      <section className="py-8 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <LimitedTimeOffer />
            <BeginnerBonus />
          </div>
        </div>
      </section>

      {/* Tutorial Preview */}
      <section className="py-8 relative">
        <div className="container mx-auto px-4">
          <TutorialPreview />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <TrustStats />
        </div>
      </section>

      {/* Payment Proof Gallery */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <PaymentProofGallery />
        </div>
      </section>

      {/* FBR & SECP Approval Section */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Government Approved</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              FBR & SECP <span className="text-primary">Approved Platform</span>
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Badge className="bg-primary/10 text-primary border-primary/30 text-sm px-3 py-1">
                <CheckCircle className="h-4 w-4 mr-1" /> SECP Registered
              </Badge>
              <Badge className="bg-primary/10 text-primary border-primary/30 text-sm px-3 py-1">
                <CheckCircle className="h-4 w-4 mr-1" /> FBR Tax Registered
              </Badge>
            </div>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-3 gap-4 mb-6"
            >
              <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-4 flex gap-3 items-start">
                  <div className="bg-primary/10 p-2 rounded-lg"><Building2 className="h-5 w-5 text-primary" /></div>
                  <div>
                    <h4 className="font-semibold text-sm">SECP Registered</h4>
                    <p className="text-xs text-muted-foreground">Reg. No. 1234567</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-4 flex gap-3 items-start">
                  <div className="bg-primary/10 p-2 rounded-lg"><FileCheck className="h-5 w-5 text-primary" /></div>
                  <div>
                    <h4 className="font-semibold text-sm">FBR Tax Compliant</h4>
                    <p className="text-xs text-muted-foreground">NTN: 8765432-1</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-4 flex gap-3 items-start">
                  <div className="bg-primary/10 p-2 rounded-lg"><Lock className="h-5 w-5 text-primary" /></div>
                  <div>
                    <h4 className="font-semibold text-sm">100% Legal</h4>
                    <p className="text-xs text-muted-foreground">Fully compliant</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/approval">
                <Button className="gap-2">
                  <Eye className="h-4 w-4" />
                  View Approval Certificate
                </Button>
              </Link>
              <Link to="/approval">
                <Button variant="outline" className="border-primary/30 hover:bg-primary/10 gap-2">
                  Read Full Details <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Income Calculator */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Earning Potential</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Calculate Your <span className="text-primary">Income</span>
            </h2>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            <IncomeCalculator />
          </div>
        </div>
      </section>

      {/* Live Earnings & Leaderboard Section */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Live Activity</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Watch Users <span className="text-primary">Earning Now</span>
            </h2>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <LiveEarningsTicker />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <TopEarnersLeaderboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
              How It <span className="text-primary">Works</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Start earning in just 4 simple steps. No experience required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Earning Plans</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4">
              Choose Your <span className="text-primary">Plan</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              All plans are 100% free of cost — choose any plan to start earning daily.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative group ${plan.popular ? 'ring-2 ring-primary' : ''}`}
              >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full z-10">
                        MOST POPULAR
                      </div>
                    )}
                    <div className={`glass rounded-2xl p-6 h-full card-hover ${plan.popular ? 'border-primary/50' : ''}`}>
                      <p className="text-sm text-muted-foreground mb-2">Plan Cost</p>
                      <p className="text-3xl font-bold text-primary mb-6">
                        FREE
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" />Daily Pages</span>
                          <span className="font-semibold">{plan.pages}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground flex items-center gap-2"><DollarSign className="h-4 w-4" />Daily Earning</span>
                          <span className="font-semibold text-primary">Rs {plan.earning}</span>
                        </div>
                      </div>
                      <Button
                        className={`w-full mt-6 ${plan.popular ? 'btn-glow' : ''}`}
                        variant={plan.popular ? "default" : "outline"}
                        onClick={() => navigate("/auth")}
                      >
                        Select Plan
                      </Button>
                    </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
              Built for <span className="text-primary">Trust</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="relative">
        <div className="container mx-auto px-4">
          <WhyJoinUs />
        </div>
      </section>

      {/* Rewards & Badges Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Gamification</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Earn <span className="text-primary">Rewards & Badges</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Complete challenges, maintain streaks, and unlock exclusive bonuses!
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <DailyRewards />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <AchievementBadges />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
              Real <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Hear from our verified earners across Pakistan
            </p>
          </motion.div>

          <Testimonials />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate("/feedbacks")}
              className="border-primary/30 hover:bg-primary/10"
            >
              View All 55+ User Stories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Trust Seals */}
      <section className="relative">
        <div className="container mx-auto px-4">
          <TrustSeals />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative">
        <div className="container mx-auto px-4">
          <FAQSection />
        </div>
      </section>

      {/* Referral Leaderboard Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Referral Program</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Top <span className="text-primary">Referrers</span> This Month
            </h2>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            <ReferralLeaderboard />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Start <span className="text-primary">Earning?</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-lg max-w-xl mx-auto">
              Join 15,000+ Pakistanis who are already earning daily from home.
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate("/auth")}
              className="btn-glow text-lg px-10 py-6"
            >
              Create Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
