import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { 
  Sparkles, 
  Menu, 
  X, 
  Home, 
  DollarSign, 
  MessageSquare, 
  Shield, 
  Info,
  LogOut,
  LayoutDashboard,
  ImageIcon,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const publicLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Earnings", href: "/earnings", icon: DollarSign },
  { name: "Payment Proofs", href: "/payment-proofs", icon: ImageIcon },
  { name: "FBR & SECP Approval", href: "/approval", icon: Shield },
  { name: "Tutorial", href: "/tutorial", icon: Play },
  { name: "Feedbacks", href: "/feedbacks", icon: MessageSquare },
  { name: "About", href: "/about", icon: Info },
];

const legalLinks = [
  { name: "Privacy", href: "/privacy-policy" },
  { name: "Terms", href: "/terms-of-service" },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => navigate("/")}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-bold text-foreground">
                Assign<span className="text-primary">Earn</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {publicLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                size="sm"
                onClick={() => navigate(link.href)}
                className={`gap-2 ${isActive(link.href) ? 'bg-primary/10 text-primary' : ''}`}
              >
                <link.icon className="h-4 w-4" />
                {link.name}
              </Button>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/dashboard")}
                  className="gap-2"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleSignOut}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/auth")}
                >
                  Login
                </Button>
                <Button 
                  onClick={() => navigate("/auth")}
                  className="btn-glow"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border/50"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {publicLinks.map((link) => (
                <Button
                  key={link.href}
                  variant="ghost"
                  className={`w-full justify-start gap-3 ${isActive(link.href) ? 'bg-primary/10 text-primary' : ''}`}
                  onClick={() => {
                    navigate(link.href);
                    setMobileMenuOpen(false);
                  }}
                >
                  <link.icon className="h-5 w-5" />
                  {link.name}
                </Button>
              ))}
              
              <div className="border-t border-border/50 pt-2 mt-2">
                {legalLinks.map((link) => (
                  <Button
                    key={link.href}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-muted-foreground"
                    onClick={() => {
                      navigate(link.href);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    {link.name}
                  </Button>
                ))}
              </div>

              <div className="border-t border-border/50 pt-4 mt-2 space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeToggle />
                </div>
                {user ? (
                  <>
                    <Button 
                      className="w-full gap-2"
                      onClick={() => {
                        navigate("/dashboard");
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full gap-2"
                      onClick={handleSignOut}
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        navigate("/auth");
                        setMobileMenuOpen(false);
                      }}
                    >
                      Login
                    </Button>
                    <Button 
                      className="w-full btn-glow"
                      onClick={() => {
                        navigate("/auth");
                        setMobileMenuOpen(false);
                      }}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
