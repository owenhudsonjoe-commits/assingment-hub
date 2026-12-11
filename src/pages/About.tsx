import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Target, 
  Heart, 
  Users, 
  Award, 
  TrendingUp, 
  Shield,
  ArrowRight,
  CheckCircle,
  Sparkles
} from "lucide-react";

const stats = [
  { value: "15,000+", label: "Active Users" },
  { value: "Rs 50M+", label: "Total Paid Out" },
  { value: "500K+", label: "Assignments Completed" },
  { value: "4.9/5", label: "User Rating" },
];

const values = [
  {
    icon: Shield,
    title: "Trust & Transparency",
    description: "We believe in complete transparency in all our operations. Every transaction, every assignment is tracked and verifiable."
  },
  {
    icon: Heart,
    title: "User First",
    description: "Our users are our priority. We constantly improve our platform based on user feedback and needs."
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "We maintain high standards for all assignments and ensure fair evaluation for every submission."
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunity",
    description: "We provide genuine earning opportunities that help our users achieve financial independence."
  },
];

const team = [
  { name: "Imtiyaz Saim", role: "Founder & CEO", description: "Vision to empower Pakistani youth with earning opportunities" },
  { name: "Support Team", role: "24/7 Customer Support", description: "Dedicated team to help you every step of the way" },
  { name: "Technical Team", role: "Platform Development", description: "Building a secure and reliable earning platform" },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      {/* Hero */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">AssignEarn</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Pakistan's most trusted assignment earning platform, empowering thousands 
              to earn from the comfort of their homes. ہم آپ کے ساتھ ہیں
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 relative bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Empowering Pakistan's <span className="text-primary">Youth</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We started AssignEarn with a simple mission: to provide genuine earning opportunities 
                to people across Pakistan. Whether you're a student, housewife, or someone looking 
                for extra income, we believe everyone deserves a chance to earn with dignity.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                ہمارا مقصد پاکستان کے نوجوانوں کو گھر بیٹھے کمانے کے مواقع فراہم کرنا ہے۔ 
                ہم اعتماد اور شفافیت پر یقین رکھتے ہیں۔
              </p>
              <div className="space-y-3">
                {["Real earning opportunities", "Secure payments", "24/7 support", "No experience needed"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8"
            >
              <Target className="h-16 w-16 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become Pakistan's leading platform for home-based earning opportunities, 
                helping 1 million Pakistanis achieve financial freedom by 2025.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              What We <span className="text-primary">Stand For</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 relative bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Meet the <span className="text-primary">Team</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-primary text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join <span className="text-primary">AssignEarn</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Start your earning journey today and join thousands of satisfied users.
            </p>
            <Button 
              size="lg" 
              className="btn-glow"
              onClick={() => navigate("/auth")}
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
