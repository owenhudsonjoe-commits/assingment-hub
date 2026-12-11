import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/PageLayout";
import { IncomeCalculator } from "@/components/IncomeCalculator";
import { motion } from "framer-motion";
import { 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Users, 
  Award,
  ChevronRight,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const plans = [
  { deposit: 500, pages: "1-2", earning: "350-700", popular: false },
  { deposit: 1000, pages: "4-5", earning: "700-1,200", popular: false },
  { deposit: 2000, pages: "7-9", earning: "1,400-2,200", popular: true },
  { deposit: 5000, pages: "12-15", earning: "3,000-4,500", popular: false },
  { deposit: 10000, pages: "20-25", earning: "6,000-9,000", popular: false },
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

const benefits = [
  "Daily assignments based on your plan",
  "Instant payment verification",
  "No experience required",
  "Work from anywhere in Pakistan",
  "24/7 customer support",
  "Referral bonus up to Rs 500",
];

export default function Earnings() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Earning Plans
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Start Earning <span className="text-primary">Today</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Choose a plan that fits your earning goals. Higher deposits mean more assignments 
              and higher daily earnings. روزانہ گھر بیٹھے کمائیں
            </p>
          </motion.div>
        </div>
      </section>

      {/* Income Calculator */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold">
              Calculate Your <span className="text-primary">Potential Earnings</span>
            </h2>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            <IncomeCalculator />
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
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Earning Plans</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
              Choose Your <span className="text-primary">Plan</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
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
                  <p className="text-sm text-muted-foreground mb-2">Deposit Amount</p>
                  <p className="text-3xl font-bold text-primary mb-6">
                    Rs {plan.deposit.toLocaleString()}
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Daily Pages
                      </span>
                      <span className="font-semibold">{plan.pages}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Daily Earning
                      </span>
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

      {/* How It Works */}
      <section className="py-20 relative bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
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

      {/* Benefits */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Benefits of <span className="text-primary">AssignEarn</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                We provide the most trusted and reliable earning platform in Pakistan. 
                آپ کے اعتماد کی ضمانت
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8"
            >
              <div className="text-center">
                <TrendingUp className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Ready to Start?</h3>
                <p className="text-muted-foreground mb-6">
                  Join thousands of Pakistanis already earning from home
                </p>
                <Button 
                  size="lg" 
                  className="btn-glow w-full"
                  onClick={() => navigate("/auth")}
                >
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
