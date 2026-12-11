import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, HelpCircle, MessageSquare } from "lucide-react";
import { FAQSection } from "@/components/FAQSection";
import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />
      
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <HelpCircle className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">FAQ - Sawalat</h1>
            </div>
          </div>
          <Link to="/feedbacks">
            <Button variant="outline" size="sm" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              More Questions?
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FAQSection />
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-center glass rounded-2xl p-8"
        >
          <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Still Have Questions?</h3>
          <p className="text-muted-foreground mb-4">
            Agar aapka sawaal yahan nahi mila toh humse contact karein
          </p>
          <Link to="/feedbacks">
            <Button className="btn-glow">
              <MessageSquare className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}