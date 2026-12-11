import { motion } from "framer-motion";
import { Shield, Users, Clock, Award, Banknote, Star } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { label: "Active Users", value: 15847, suffix: "+", icon: Users },
  { label: "Total Paid Out", value: 8500000, prefix: "Rs ", icon: Banknote },
  { label: "Success Rate", value: 99.2, suffix: "%", icon: Award },
  { label: "Avg. Payout Time", value: 24, suffix: "h", icon: Clock },
];

const AnimatedNumber = ({ 
  value, 
  prefix = "", 
  suffix = "" 
}: { 
  value: number; 
  prefix?: string; 
  suffix?: string; 
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + "K";
    }
    return num.toLocaleString();
  };

  return (
    <span>
      {prefix}{typeof value === 'number' && value >= 1000 ? formatNumber(displayValue) : displayValue.toFixed(value % 1 !== 0 ? 1 : 0)}{suffix}
    </span>
  );
};

export function TrustStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-4 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-primary/10 rounded-xl mb-3">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function TrustBadges() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex flex-wrap items-center justify-center gap-6 py-6"
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Shield className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium">Secure Payments</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Award className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium">Verified Platform</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Users className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium">15,000+ Users</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Star className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium">4.9 Rating</span>
      </div>
    </motion.div>
  );
}

const testimonials = [
  {
    name: "Fatima Zahra",
    city: "Lahore",
    text: "I earned Rs 45,000 in my first month! The assignments are easy and payment is always on time.",
    rating: 5,
    earnings: "Rs 45,000/month",
    avatar: "F"
  },
  {
    name: "Muhammad Ali",
    city: "Karachi",
    text: "Best earning platform in Pakistan. I do 2-3 assignments daily and earn good money from home.",
    rating: 5,
    earnings: "Rs 3,500/day",
    avatar: "M"
  },
  {
    name: "Ayesha Khan",
    city: "Islamabad",
    text: "Started with Rs 1,000 plan and now upgraded to Rs 10,000. Life changing opportunity!",
    rating: 5,
    earnings: "Rs 8,000/day",
    avatar: "A"
  },
  {
    name: "Hassan Ahmed",
    city: "Rawalpindi",
    text: "Withdraw within 24 hours. Very reliable and professional. Highly recommended!",
    rating: 5,
    earnings: "Rs 2,200/day",
    avatar: "H"
  },
];

export function Testimonials() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                {testimonial.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.city}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-4">"{testimonial.text}"</p>
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <span className="text-xs text-muted-foreground">Verified Earner</span>
              <span className="text-sm font-bold text-primary">{testimonial.earnings}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
