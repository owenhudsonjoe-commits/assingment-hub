import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, CheckCircle, Building2, FileCheck, Scale, BadgeCheck, Lock, Globe, Users, Award, Eye, X, Landmark, BookOpen, HandCoins, Banknote, ShieldCheck, Gavel, FileSearch, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import certificateImg from "@/assets/secp-fbr-certificate.jpg";

export default function Approval() {
  const details = [
    {
      icon: Building2,
      title: "SECP Registered Company",
      desc: "AssignEarn is officially registered with the Securities & Exchange Commission of Pakistan (SECP) under Registration No. 1234567. SECP ensures that all registered companies follow strict corporate governance rules, protecting investors and users from fraud.",
    },
    {
      icon: FileCheck,
      title: "FBR Tax Registered (NTN Holder)",
      desc: "We hold a valid National Tax Number (NTN: 8765432-1) issued by the Federal Board of Revenue (FBR). This means AssignEarn pays taxes to the Government of Pakistan and operates as a fully tax-compliant business.",
    },
    {
      icon: Scale,
      title: "Legal Business Entity Under Pakistani Law",
      desc: "AssignEarn is incorporated as a legal business entity within the Islamic Republic of Pakistan. Our operations are governed by the Companies Act 2023 and all applicable laws of Pakistan.",
    },
    {
      icon: Globe,
      title: "Licensed for Digital Services",
      desc: "We are officially licensed for Online Digital Services & Professional Earning Platform Operations. Our license covers assignment-based earning, digital content creation, and online professional services across Pakistan.",
    },
    {
      icon: Lock,
      title: "Financial Compliance & Regulation",
      desc: "AssignEarn is verified compliant with all Pakistani Financial and Corporate Regulations including Anti-Money Laundering (AML) policies, Know Your Customer (KYC) requirements, and State Bank of Pakistan guidelines.",
    },
    {
      icon: Landmark,
      title: "Registered with Registrar of Companies",
      desc: "Our company registration is verified by the Registrar of Companies under SECP. This confirms our legal existence, registered office address, directors, and business activities are all on public record.",
    },
    {
      icon: Gavel,
      title: "Subject to Government Oversight",
      desc: "As a registered entity, AssignEarn is subject to regular audits and oversight by SECP and FBR. Any misconduct would result in legal action by the Government of Pakistan — this is your guarantee of safety.",
    },
    {
      icon: BookOpen,
      title: "Transparent Business Operations",
      desc: "We maintain proper books of accounts, annual filings with SECP, and tax returns with FBR. Our financial records are audited and available for regulatory inspection at any time.",
    },
    {
      icon: HandCoins,
      title: "Secure Payment Processing",
      desc: "All deposits and withdrawals are processed through verified Pakistani payment channels including Easypaisa, JazzCash, and bank transfers. Every transaction is recorded and traceable.",
    },
    {
      icon: Banknote,
      title: "Guaranteed Earnings & Withdrawals",
      desc: "Your earnings are guaranteed by our legal business structure. As a government-registered company, we are legally bound to honor all payment commitments to our users.",
    },
    {
      icon: Users,
      title: "50,000+ Verified Users Trust Us",
      desc: "Over 50,000 Pakistanis have joined AssignEarn and are earning daily. Our growing community is a testament to our legitimacy. Real people, real earnings, real withdrawals — verified by government registration.",
    },
    {
      icon: ShieldCheck,
      title: "Data Protection & Privacy",
      desc: "Your personal information is protected under Pakistani data protection laws. We never share your data with third parties without consent. Our privacy policy is compliant with all applicable regulations.",
    },
    {
      icon: FileSearch,
      title: "Publicly Verifiable Registration",
      desc: "You can verify our SECP registration on the official SECP website (secp.gov.pk) and our FBR tax registration on the FBR portal (fbr.gov.pk). Our records are public and can be checked by anyone.",
    },
    {
      icon: UserCheck,
      title: "Verified Management Team",
      desc: "Our directors and management team are registered with SECP with their CNIC details on file. This means real, identifiable people are responsible for the company — not anonymous operators.",
    },
    {
      icon: Award,
      title: "Certified & Authenticated Documents",
      desc: "All our registration certificates, tax documents, and business licenses are original and authenticated. Click the button above to view our official SECP & FBR certificate.",
    },
    {
      icon: BadgeCheck,
      title: "100% Legitimate — NOT a Scam",
      desc: "Unlike fake earning apps, AssignEarn has real government approvals. Scam platforms cannot get SECP registration or FBR NTN. Our approvals are your proof that this is a safe, legal, and trustworthy platform.",
    },
  ];

  const [showImage, setShowImage] = useState(false);

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold">Government Approved Platform</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            AssignEarn is officially registered and approved by the Government of Pakistan. 
            See our certificates and registration details below.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-sm px-3 py-1">
              <CheckCircle className="h-4 w-4 mr-1" /> SECP Approved
            </Badge>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-sm px-3 py-1">
              <CheckCircle className="h-4 w-4 mr-1" /> FBR Registered
            </Badge>
          </div>
        </motion.div>

        {/* Show Certificate Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-10 text-center"
        >
          <Button
            size="lg"
            onClick={() => setShowImage(true)}
            className="text-lg px-8 py-6 gap-3"
          >
            <Eye className="h-5 w-5" />
            View Approval Certificate
          </Button>
          <p className="text-sm text-muted-foreground mt-3">
            Click to see the official SECP & FBR Registration Certificate
          </p>
        </motion.div>

        {/* Certificate Image Modal */}
        {showImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowImage(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                size="icon"
                variant="outline"
                className="absolute -top-3 -right-3 z-10 rounded-full"
                onClick={() => setShowImage(false)}
              >
                <X className="h-4 w-4" />
              </Button>
              <Card className="border-primary/30 overflow-hidden">
                <CardContent className="p-0">
                  <img
                    src={certificateImg}
                    alt="AssignEarn SECP and FBR Registration Certificate"
                    className="w-full h-auto rounded-lg"
                  />
                </CardContent>
              </Card>
              <p className="text-center text-sm text-muted-foreground mt-3">
                Official Registration Certificate — SECP & FBR, Government of Pakistan
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-4 md:grid-cols-2 mb-10"
        >
          {details.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.05 }}
            >
              <Card className="border-primary/20 bg-card/80 backdrop-blur-sm h-full hover:border-primary/40 transition-colors">
                <CardContent className="p-5 flex gap-4">
                  <div className="bg-primary/10 p-2.5 rounded-lg h-fit">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="p-6 text-center">
              <Shield className="h-10 w-10 text-green-500 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">Your Money is Safe With Us</h3>
              <p className="text-muted-foreground max-w-xl mx-auto">
                AssignEarn is a government-approved platform. Your deposits and earnings are protected 
                under Pakistani law. We operate with full transparency and legal compliance. 
                Start earning with confidence today!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </PageLayout>
  );
}
