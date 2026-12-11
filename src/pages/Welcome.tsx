import { motion } from "framer-motion";
import { Globe, Download, Sparkles, Shield, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import assignearnLogo from "@/assets/assignearn-logo.jpg";
import { isRunningInNativeApp } from "@/utils/detectNativeApp";
import { ThemeToggle } from "@/components/ThemeToggle";

const WELCOME_SEEN_KEY = "assignearn_welcome_seen";

export default function Welcome() {
  const navigate = useNavigate();

  // Check if user has already seen the welcome page OR is running in APK
  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem(WELCOME_SEEN_KEY);
    const isInNativeApp = isRunningInNativeApp();
    
    // Skip splash page if already seen OR running inside APK
    if (hasSeenWelcome === "true" || isInNativeApp) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleVisitSite = () => {
    localStorage.setItem(WELCOME_SEEN_KEY, "true");
    navigate("/home");
  };

  const handleDownloadApp = () => {
    localStorage.setItem(WELCOME_SEEN_KEY, "true");
    const link = document.createElement("a");
    link.href = "/downloads/assignearn.apk";
    link.download = "AssignEarn-UltraPro.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background relative overflow-hidden flex items-center justify-center">
      {/* Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--primary) / 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--primary) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-4 py-8 max-w-lg w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Logo Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto mb-8"
          >
            {/* Glow Effect Behind Logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 bg-primary/30 rounded-full blur-3xl animate-pulse" />
            </div>
            
            {/* Logo */}
            <motion.div
              className="relative w-56 h-56 mx-auto"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={assignearnLogo}
                alt="AssignEarn Ultra Pro"
                className="w-full h-full object-contain rounded-2xl shadow-2xl shadow-primary/20"
              />
              
              {/* Sparkle Effects */}
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-6 h-6 text-yellow-400" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            ASSIGN EARN
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-primary font-semibold mb-2"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            ULTRA PRO
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground mb-10 text-sm md:text-base"
          >
            Pakistan's #1 Assignment Earning Platform
          </motion.p>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Visit Website Button */}
            <motion.button
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px hsl(var(--primary) / 0.5)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleVisitSite}
              className="w-full py-4 px-6 bg-gradient-to-r from-primary to-accent rounded-2xl text-primary-foreground font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/30 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Globe className="w-6 h-6 relative z-10" />
              <span className="relative z-10">Visit Website</span>
              <Zap className="w-5 h-5 relative z-10 text-yellow-300" />
            </motion.button>

            {/* Download App Button */}
            <motion.button
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px hsl(var(--accent) / 0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadApp}
              className="w-full py-4 px-6 bg-background/80 backdrop-blur-xl border-2 border-primary/50 rounded-2xl text-foreground font-bold text-lg flex items-center justify-center gap-3 relative overflow-hidden group hover:border-primary transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Download className="w-6 h-6 relative z-10 text-primary" />
              <span className="relative z-10">Download App</span>
              <span className="relative z-10 text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">APK</span>
            </motion.button>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex items-center justify-center gap-6 text-muted-foreground"
          >
            <div className="flex items-center gap-2 text-xs">
              <Shield className="w-4 h-4 text-primary" />
              <span>100% Secure</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>50,000+ Users</span>
            </div>
          </motion.div>

          {/* Version Info */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 text-xs text-muted-foreground/60"
          >
            Version 2.0 • Made in Pakistan 🇵🇰
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
