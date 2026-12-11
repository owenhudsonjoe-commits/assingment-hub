import { motion } from "framer-motion";
import { 
  Wallet, 
  Clock, 
  Shield, 
  Smartphone, 
  Users, 
  Zap,
  CheckCircle
} from "lucide-react";

const reasons = [
  {
    icon: Wallet,
    title: "Guaranteed Payments",
    description: "100% verified payouts to your Easypaisa/JazzCash",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description: "Work anytime, anywhere - your schedule, your rules",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Bank-level encryption protects your data",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Complete assignments from your phone easily",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Users,
    title: "Active Community",
    description: "Join 15,000+ successful Pakistani earners",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Zap,
    title: "Instant Assignments",
    description: "AI generates work for you in seconds",
    color: "from-yellow-500 to-amber-500"
  }
];

export const WhyJoinUs = () => {
  return (
    <div className="py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Benefits</span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
          Why <span className="text-primary">15,000+</span> Pakistanis Choose Us
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          We've helped thousands of people earn from home. Here's why they love us.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6 card-hover group"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
              <reason.icon className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
              {reason.title}
              <CheckCircle className="h-4 w-4 text-green-500" />
            </h3>
            <p className="text-sm text-muted-foreground">{reason.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
