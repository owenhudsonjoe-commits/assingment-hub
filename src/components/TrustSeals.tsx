import { motion } from "framer-motion";
import { Shield, Lock, CheckCircle, Award, Users, BadgeCheck } from "lucide-react";

const seals = [
  {
    icon: Shield,
    title: "100% Safe",
    description: "Bank-level encryption",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Protected transactions",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: CheckCircle,
    title: "Verified Platform",
    description: "Trusted by 15,000+",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Award,
    title: "Guaranteed Payouts",
    description: "100% payment rate",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: BadgeCheck,
    title: "Authentic Reviews",
    description: "Real user feedback",
    color: "from-pink-500 to-rose-500"
  }
];

export const TrustSeals = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8"
    >
      <div className="text-center mb-8">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Trust & Security</span>
        <h3 className="text-2xl font-bold mt-2 text-foreground">Your Safety is Our Priority</h3>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4">
        {seals.map((seal, index) => (
          <motion.div
            key={seal.title}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="glass rounded-xl p-4 flex items-center gap-3 min-w-[200px] border border-border/50 hover:border-primary/30 transition-colors cursor-default"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${seal.color} flex items-center justify-center shadow-lg`}>
              <seal.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-foreground">{seal.title}</p>
              <p className="text-xs text-muted-foreground">{seal.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
