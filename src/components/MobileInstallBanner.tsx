import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Smartphone } from "lucide-react";
import { isRunningInNativeApp } from "@/utils/detectNativeApp";

const BANNER_DISMISSED_KEY = "assignearn_install_banner_dismissed";

export function MobileInstallBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Don't show banner if running inside APK/native app
    const isInNativeApp = isRunningInNativeApp();
    if (isInNativeApp) return;

    // Check if user hasn't dismissed the banner
    const isDismissed = localStorage.getItem(BANNER_DISMISSED_KEY) === "true";

    if (!isDismissed) {
      // Show banner after a short delay
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(BANNER_DISMISSED_KEY, "true");
    setIsVisible(false);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/downloads/assignearn.apk";
    link.download = "AssignEarn-UltraPro.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleDismiss();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-3 bg-gradient-to-r from-primary to-accent shadow-2xl shadow-primary/30"
        >
          <div className="flex items-center gap-3">
            {/* Icon */}
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-primary-foreground" />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-primary-foreground font-bold text-sm">
                Get AssignEarn App
              </p>
              <p className="text-primary-foreground/80 text-xs truncate">
                Faster experience with our Android app
              </p>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="flex-shrink-0 bg-white text-primary font-bold text-sm px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Install
            </button>

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 p-1 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
