import { Toaster } from "@/components/ui/toaster";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { LiveNotificationsProvider } from "@/contexts/LiveNotificationsContext";
import { MobileInstallBanner } from "@/components/MobileInstallBanner";

import Welcome from "./pages/Welcome";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Plans from "./pages/Plans";
import Deposit from "./pages/Deposit";
import Assignments from "./pages/Assignments";
import AssignmentDetail from "./pages/AssignmentDetail";
import Withdraw from "./pages/Withdraw";
import Referrals from "./pages/Referrals";
import Feedbacks from "./pages/Feedbacks";
import PaymentProofs from "./pages/PaymentProofs";
import Earnings from "./pages/Earnings";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import LiveEarnings from "./pages/LiveEarnings";
import FAQ from "./pages/FAQ";
import Calculator from "./pages/Calculator";
import Leaderboard from "./pages/Leaderboard";
import Rewards from "./pages/Rewards";
import HowItWorks from "./pages/HowItWorks";
import Tutorial from "./pages/Tutorial";
import Approval from "./pages/Approval";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Check for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <LiveNotificationsProvider>
              
              <MobileInstallBanner />
              <Routes>
                <Route path="/" element={<Welcome />} />
                <Route path="/home" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/plans" element={<Plans />} />
                <Route path="/deposit/:planId" element={<Deposit />} />
                <Route path="/assignments" element={<Assignments />} />
                <Route path="/assignments/:id" element={<AssignmentDetail />} />
                <Route path="/withdraw" element={<Withdraw />} />
                <Route path="/referrals" element={<Referrals />} />
                <Route path="/feedbacks" element={<Feedbacks />} />
                <Route path="/payment-proofs" element={<PaymentProofs />} />
                <Route path="/earnings" element={<Earnings />} />
                <Route path="/live-earnings" element={<LiveEarnings />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/calculator" element={<Calculator />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/rewards" element={<Rewards />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/tutorial" element={<Tutorial />} />
                <Route path="/approval" element={<Approval />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </LiveNotificationsProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
