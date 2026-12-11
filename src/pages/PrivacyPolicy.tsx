import { PageLayout } from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Shield, Lock, Eye, FileText, Users, Bell } from "lucide-react";

const sections = [
  {
    icon: FileText,
    title: "Information We Collect",
    content: [
      "Personal information (name, email, phone number) when you register",
      "Payment information for deposits and withdrawals",
      "Assignment submission data and completion records",
      "Device and browser information for security purposes"
    ]
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    content: [
      "To create and manage your account",
      "To process payments and verify transactions",
      "To assign and track your assignments",
      "To communicate important updates and notifications",
      "To improve our platform and services"
    ]
  },
  {
    icon: Shield,
    title: "Data Protection",
    content: [
      "All data is encrypted using industry-standard SSL encryption",
      "We never share your personal information with third parties",
      "Payment details are processed through secure payment gateways",
      "Regular security audits to protect your information"
    ]
  },
  {
    icon: Lock,
    title: "Your Rights",
    content: [
      "Access your personal data at any time through your dashboard",
      "Request correction of inaccurate information",
      "Request deletion of your account and data",
      "Opt-out of marketing communications"
    ]
  },
  {
    icon: Users,
    title: "Referral Program",
    content: [
      "Referral codes are linked to your account for tracking bonuses",
      "Referred user information is only used to credit your bonus",
      "We do not share referral data outside our platform"
    ]
  },
  {
    icon: Bell,
    title: "Communications",
    content: [
      "We may send important account notifications via email or SMS",
      "Marketing messages can be opted out at any time",
      "Transaction alerts are sent for security purposes"
    ]
  }
];

export default function PrivacyPolicy() {
  return (
    <PageLayout showNotifications={false}>
      {/* Hero */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy <span className="text-primary">Policy</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
            </p>
            <p className="text-muted-foreground text-sm mt-4">
              Last updated: December 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <ul className="space-y-2">
                      {section.content.map((item, i) => (
                        <li key={i} className="text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mt-12 text-center"
          >
            <h2 className="text-xl font-bold mb-4">Questions About Privacy?</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-primary font-semibold">support@assignearn.pk</p>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
