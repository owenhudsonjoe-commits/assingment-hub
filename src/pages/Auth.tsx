import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { z } from "zod";
import { Loader2, DollarSign, FileText, TrendingUp, MapPin } from "lucide-react";
import { LiveNotifications } from "@/components/LiveNotifications";
import { ThemeToggle } from "@/components/ThemeToggle";

const PAKISTAN_CITIES: { province: string; cities: string[] }[] = [
  {
    province: "Punjab",
    cities: [
      "Lahore", "Faisalabad", "Rawalpindi", "Gujranwala", "Multan",
      "Sialkot", "Bahawalpur", "Sargodha", "Jhang", "Sheikhupura",
      "Gujrat", "Rahim Yar Khan", "Kasur", "Okara", "Sahiwal",
      "Chiniot", "Hafizabad", "Dera Ghazi Khan", "Muzaffargarh",
      "Mianwali", "Khushab", "Pakpattan", "Narowal", "Toba Tek Singh",
    ],
  },
  {
    province: "Sindh",
    cities: [
      "Karachi", "Hyderabad", "Sukkur", "Larkana", "Mirpur Khas",
      "Nawabshah", "Jacobabad", "Shikarpur", "Khairpur", "Dadu",
      "Thatta", "Badin", "Sanghar", "Umerkot", "Tando Adam",
    ],
  },
  {
    province: "Khyber Pakhtunkhwa",
    cities: [
      "Peshawar", "Mardan", "Mingora (Swat)", "Abbottabad", "Kohat",
      "Nowshera", "Bannu", "Dera Ismail Khan", "Mansehra", "Charsadda",
      "Haripur", "Swabi", "Buner", "Chitral", "Hangu",
    ],
  },
  {
    province: "Balochistan",
    cities: [
      "Quetta", "Turbat", "Khuzdar", "Hub", "Chaman",
      "Gwadar", "Zhob", "Dera Murad Jamali", "Kharan", "Kalat",
    ],
  },
  {
    province: "Azad Kashmir",
    cities: ["Muzaffarabad", "Mirpur", "Rawalakot", "Bagh", "Kotli"],
  },
  {
    province: "Gilgit-Baltistan",
    cities: ["Gilgit", "Skardu", "Hunza", "Ghanche", "Diamir"],
  },
  {
    province: "Islamabad Capital Territory",
    cities: ["Islamabad"],
  },
];


const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export default function Auth() {
  const navigate = useNavigate();
  const { signUp, signIn, user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  
  
  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (!authLoading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, authLoading, navigate]);
  
  const [signUpForm, setSignUpForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    city: "",
    referralCode: "",
  });
  
  const [signInForm, setSignInForm] = useState({
    email: "",
    password: "",
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      signUpSchema.parse(signUpForm);
      
      if (!signUpForm.city) {
        toast.error("Please select your city.");
        setLoading(false);
        return;
      }

      const { error } = await signUp(
        signUpForm.email,
        signUpForm.password,
        signUpForm.name,
        signUpForm.phone,
        signUpForm.city,
        signUpForm.referralCode || undefined
      );

      // Save city locally so it's accessible without a DB column
      if (!error) localStorage.setItem("assignearn_user_city", signUpForm.city);

      if (error) {
        if (error.message.includes("already registered")) {
          toast.error("This email is already registered. Please sign in instead.");
        } else {
          toast.error(error.message);
        }
      } else {
        toast.success("Account created successfully!");
        // Trigger one-time Super Duper Plan popup on first dashboard load
        localStorage.setItem("assignearn_show_superdupe_popup", "true");
        navigate("/dashboard");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        toast.error(err.errors[0].message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      signInSchema.parse(signInForm);
      
      const { error } = await signIn(signInForm.email, signInForm.password);

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          toast.error("Invalid email or password. Please try again.");
        } else {
          toast.error(error.message);
        }
      } else {
        toast.success("Welcome back!");
        navigate("/dashboard");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        toast.error(err.errors[0].message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex relative">
      <LiveNotifications />
      {/* Theme Toggle - Top Right */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold text-primary-foreground">Assign Earn</h1>
          <p className="text-primary-foreground/80 mt-2">Your path to earning through assignments</p>
        </div>
        
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-primary-foreground/20 p-3 rounded-lg">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-primary-foreground font-semibold text-lg">Get Assignments</h3>
              <p className="text-primary-foreground/70">Receive daily academic essays based on your plan</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-primary-foreground/20 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-primary-foreground font-semibold text-lg">Complete & Submit</h3>
              <p className="text-primary-foreground/70">Submit your completed work and earn instantly</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-primary-foreground/20 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-primary-foreground font-semibold text-lg">Earn Money</h3>
              <p className="text-primary-foreground/70">Withdraw your earnings to your account</p>
            </div>
          </div>
        </div>
        
        <p className="text-primary-foreground/60 text-sm">
          © 2024 Assign Earn. All rights reserved.
        </p>
      </div>

      {/* Right side - Auth forms */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-border/50 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              <span className="lg:hidden text-primary">Assign Earn</span>
              <span className="hidden lg:inline">Welcome</span>
            </CardTitle>
            <CardDescription>
              Start earning with assignments today
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="signin" className="mt-6">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="your@email.com"
                      value={signInForm.email}
                      onChange={(e) => setSignInForm({ ...signInForm, email: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">Password</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="••••••••"
                      value={signInForm.password}
                      onChange={(e) => setSignInForm({ ...signInForm, password: e.target.value })}
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="signup" className="mt-6">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Your full name"
                      value={signUpForm.name}
                      onChange={(e) => setSignUpForm({ ...signUpForm, name: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your@email.com"
                      value={signUpForm.email}
                      onChange={(e) => setSignUpForm({ ...signUpForm, email: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-phone">Phone Number</Label>
                    <Input
                      id="signup-phone"
                      type="tel"
                      placeholder="03XXXXXXXXX"
                      value={signUpForm.phone}
                      onChange={(e) => setSignUpForm({ ...signUpForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> City / Province
                    </Label>
                    <Select
                      value={signUpForm.city}
                      onValueChange={(val) => setSignUpForm({ ...signUpForm, city: val })}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select your city" />
                      </SelectTrigger>
                      <SelectContent className="max-h-64">
                        {PAKISTAN_CITIES.map((group) => (
                          <SelectGroup key={group.province}>
                            <SelectLabel className="text-xs font-bold text-primary/70 uppercase tracking-wide">
                              {group.province}
                            </SelectLabel>
                            {group.cities.map((city) => (
                              <SelectItem key={city} value={city}>
                                {city}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={signUpForm.password}
                      onChange={(e) => setSignUpForm({ ...signUpForm, password: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="referral-code">Referral Code (Optional)</Label>
                    <Input
                      id="referral-code"
                      type="text"
                      placeholder="Enter referral code"
                      value={signUpForm.referralCode}
                      onChange={(e) => setSignUpForm({ ...signUpForm, referralCode: e.target.value.toUpperCase() })}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
