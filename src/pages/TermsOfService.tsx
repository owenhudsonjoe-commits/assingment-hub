import { PageLayout } from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileText, AlertTriangle, CheckCircle, XCircle, CreditCard, UserCheck, Scale, RefreshCw } from "lucide-react";

const sections = [
  {
    icon: UserCheck,
    title: "Account Registration",
    content: [
      "You must be at least 18 years old to register",
      "Provide accurate and complete information during registration",
      "You are responsible for maintaining the confidentiality of your account",
      "One account per person - multiple accounts will be terminated",
      "Use of fake information will result in account suspension"
    ]
  },
  {
    icon: CreditCard,
    title: "Deposits & Payments",
    content: [
      "Deposits are processed through EasyPaisa and JazzCash",
      "Screenshot verification is required for all deposits",
      "Deposits are non-refundable once approved",
      "We reserve the right to reject suspicious transactions",
      "Processing time may vary based on verification requirements"
    ]
  },
  {
    icon: FileText,
    title: "Assignments & Submissions",
    content: [
      "Assignments must be completed before the deadline",
      "Submissions must be original and not copied",
      "Late submissions may not be accepted",
      "Quality standards must be maintained for approval",
      "We reserve the right to reject substandard work"
    ]
  },
  {
    icon: CheckCircle,
    title: "Earnings & Withdrawals",
    content: [
      "Earnings are credited after assignment approval",
      "Minimum withdrawal amount applies",
      "Withdrawal processing takes 24-48 hours",
      "First withdrawal requires fee payment for verification",
      "Withdrawal to your registered payment account only"
    ]
  },
  {
    icon: AlertTriangle,
    title: "Prohibited Activities",
    content: [
      "Using fake payment screenshots",
      "Creating multiple accounts",
      "Submitting plagiarized content",
      "Attempting to manipulate the referral system",
      "Any form of fraud or deception"
    ]
  },
  {
    icon: XCircle,
    title: "Account Termination",
    content: [
      "We may suspend or terminate accounts for policy violations",
      "Fraudulent activities will result in immediate termination",
      "No refunds will be provided for terminated accounts",
      "You may request account deletion at any time"
    ]
  },
  {
    icon: Scale,
    title: "Limitation of Liability",
    content: [
      "We are not liable for any indirect or consequential damages",
      "Earnings are based on completed and approved assignments only",
      "We do not guarantee specific earning amounts",
      "Platform availability may vary due to maintenance"
    ]
  },
  {
    icon: RefreshCw,
    title: "Changes to Terms",
    content: [
      "We may update these terms at any time",
      "Continued use constitutes acceptance of updated terms",
      "Major changes will be notified via email or platform announcement"
    ]
  }
];

export default function TermsOfService() {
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
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Terms of <span className="text-primary">Service</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Please read these terms carefully before using AssignEarn platform. By registering, you agree to these terms.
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

          {/* Acceptance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mt-12 text-center border-primary/30"
          >
            <h2 className="text-xl font-bold mb-4">Agreement</h2>
            <p className="text-muted-foreground">
              By creating an account or using AssignEarn, you acknowledge that you have read, 
              understood, and agree to be bound by these Terms of Service.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mt-8 text-center"
          >
            <h2 className="text-xl font-bold mb-4">Questions?</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <p className="text-primary font-semibold">support@assignearn.pk</p>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
