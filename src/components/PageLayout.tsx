import { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { LiveNotifications } from "@/components/LiveNotifications";

interface PageLayoutProps {
  children: ReactNode;
  showNotifications?: boolean;
  showBackground?: boolean;
}

export function PageLayout({ 
  children, 
  showNotifications = true,
  showBackground = true 
}: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      {showBackground && <AnimatedBackground />}
      {showNotifications && <LiveNotifications />}
      <Navbar />
      <main className="flex-1 pt-16 relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}
