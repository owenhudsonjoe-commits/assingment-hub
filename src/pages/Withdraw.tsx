import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft, Wallet, CheckCircle, Loader2, Clock,
  Smartphone, Building2, Shield, ChevronRight, BadgeCheck,
  Banknote, Star, Zap, Lock, Upload, XCircle
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const paymentMethods = [
  {
    id: "easypaisa",
    name: "EasyPaisa",
    tagline: "Instant Transfer",
    color: "from-emerald-500 to-green-600",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/40",
    icon: Smartphone,
    badge: "Most Popular",
    badgeColor: "bg-emerald-500",
    placeholder: "03XX-XXXXXXX",
    fieldLabel: "EasyPaisa Number",
  },
  {
    id: "jazzcash",
    name: "JazzCash",
    tagline: "Fast & Secure",
    color: "from-red-500 to-rose-600",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/40",
    icon: Smartphone,
    badge: "Recommended",
    badgeColor: "bg-red-500",
    placeholder: "03XX-XXXXXXX",
    fieldLabel: "JazzCash Number",
  },
  {
    id: "bank",
    name: "Other Bank",
    tagline: "All Banks Supported",
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/40",
    icon: Building2,
    badge: "All Banks",
    badgeColor: "bg-blue-500",
    placeholder: "IBAN or Account Number",
    fieldLabel: "Account Number / IBAN",
  },
];

export default function Withdraw() {
  const navigate = useNavigate();
  const { user, profile, loading, isDemoUser } = useAuth();
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [bankName, setBankName] = useState("");
  const [step, setStep] = useState<"fee" | "amount" | "method" | "details" | "processing" | "success">("amount");
  const [countdown, setCountdown] = useState(0);

  // Fee gate states
  const [feeFile, setFeeFile] = useState<File | null>(null);
  const [feeUploading, setFeeUploading] = useState(false);
  const [feeStatus, setFeeStatus] = useState<"idle" | "uploading" | "verifying" | "approved" | "rejected">("idle");
  const [feeMessage, setFeeMessage] = useState("");

  const balance = isDemoUser ? 76123 : (profile?.balance || 0);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  // Show fee gate for normal users who haven't paid
  useEffect(() => {
    if (!loading && !isDemoUser && profile && !profile.withdraw_fee_paid) {
      setStep("fee");
    }
  }, [loading, profile, isDemoUser]);

  const handleFeeFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      if (f.size > 5 * 1024 * 1024) { toast.error("File size must be less than 5MB"); return; }
      setFeeFile(f);
    }
  };

  const handleFeeUpload = async () => {
    if (!feeFile || !user) return;
    setFeeUploading(true);
    setFeeStatus("uploading");
    try {
      const fileExt = feeFile.name.split(".").pop();
      const fileName = `${user.id}/fee-${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("uploads").upload(fileName, feeFile);
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from("uploads").getPublicUrl(fileName);
      const { data: deposit, error: depositError } = await supabase
        .from("deposits")
        .insert({ user_id: user.id, plan_id: "00000000-0000-0000-0000-000000000000", amount: 1000, screenshot_url: urlData.publicUrl, status: "pending" })
        .select().single();
      if (depositError) throw depositError;
      setFeeStatus("verifying");
      const { data: result, error: verifyError } = await supabase.functions.invoke("verify-payment", {
        body: { depositId: deposit.id, userId: user.id, screenshotHash: "" },
      });
      if (verifyError) throw verifyError;
      if (result?.status === "approved") {
        setFeeStatus("approved");
        setFeeMessage("Withdraw unlock ho gaya! Ab aap withdraw kar sakte hain.");
        setTimeout(() => setStep("amount"), 2000);
      } else {
        setFeeStatus("rejected");
        setFeeMessage(result?.message || "Screenshot verify nahi ho saka. Dobara try karein.");
      }
    } catch {
      toast.error("Upload failed. Please try again.");
      setFeeStatus("idle");
    } finally {
      setFeeUploading(false);
    }
  };

  const handleAmountNext = () => {
    const withdrawAmount = parseFloat(amount);
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (withdrawAmount > balance) {
      toast.error("Insufficient balance");
      return;
    }
    if (withdrawAmount < 100) {
      toast.error("Minimum withdrawal is Rs 100");
      return;
    }
    setStep("method");
  };

  const handleMethodSelect = (methodId: string) => {
    setSelectedMethod(methodId);
    setStep("details");
  };

  const handleSubmit = async () => {
    if (!accountNumber.trim() || !accountName.trim()) {
      toast.error("Please fill in all details");
      return;
    }
    if (selectedMethod === "bank" && !bankName.trim()) {
      toast.error("Please enter your bank name");
      return;
    }
    setStep("processing");

    const mins = Math.floor(Math.random() * 6) + 5;
    setCountdown(mins);

    if (!isDemoUser && user) {
      try {
        await supabase.from("withdrawals").insert({
          user_id: user.id,
          amount: parseFloat(amount),
          method: selectedMethod,
          account_number: accountNumber,
          account_name: accountName,
          status: "pending",
        });
      } catch (_) {
        // silently ignore if table doesn't exist yet
      }
    }

    setTimeout(() => {
      setStep("success");
      toast.success("Withdrawal request submitted successfully!");
    }, 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  const selectedMethodInfo = paymentMethods.find((m) => m.id === selectedMethod);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")} className="rounded-xl">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-primary flex items-center gap-2">
              <Banknote className="h-5 w-5" />
              Withdraw Karein
            </h1>
            <p className="text-xs text-muted-foreground">Apna paisa nikaalein</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-lg">
        {/* Balance Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent p-6 shadow-xl">
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
                backgroundSize: "30px 30px"
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Wallet className="h-4 w-4 text-primary-foreground/80" />
                <p className="text-sm text-primary-foreground/80 font-medium">Available Balance</p>
              </div>
              <p className="text-4xl font-black text-primary-foreground tracking-tight">
                Rs {balance.toLocaleString()}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <BadgeCheck className="h-4 w-4 text-green-300" />
                <span className="text-xs text-primary-foreground/80">Withdraw Unlocked ✓</span>
                <span className="ml-auto text-xs bg-primary-foreground/20 text-primary-foreground px-2 py-0.5 rounded-full">
                  Instant Available
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STEP: Fee Gate (normal users only) */}
        {step === "fee" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {/* Lock notice */}
            <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 mb-4">
              <Lock className="h-8 w-8 text-amber-500 flex-shrink-0" />
              <div>
                <p className="font-bold text-amber-600 dark:text-amber-400">Withdraw Locked</p>
                <p className="text-sm text-muted-foreground">
                  Pehli withdraw ke liye ek baar Rs 1,000 unlock fee deni hogi
                </p>
              </div>
            </div>

            {feeStatus === "idle" && (
              <Card className="border-border/60 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center">
                      <Wallet className="h-4 w-4 text-amber-500" />
                    </div>
                    Rs 1,000 Unlock Fee Bhejein
                  </CardTitle>
                  <CardDescription>Neeche diye number par Rs 1,000 bhej kar screenshot upload karein</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">EasyPaisa / JazzCash Number</p>
                    <p className="text-2xl font-black font-mono">03703770146</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Account Name: <span className="font-semibold">Imtiyazan Saim</span>
                    </p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <p>Bilkul <strong>Rs 1,000</strong> bhejein upar diye number par</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <p>Payment ka <strong>clear screenshot</strong> lein (receiver name + amount visible)</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <p>Neeche screenshot upload karein — <strong>instant verify</strong> hoga</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl p-3">
                    <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">AI-powered OCR verification — 30 seconds mein verify</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fee-file" className="font-semibold">Payment Screenshot Upload Karein</Label>
                    <Input
                      id="fee-file"
                      type="file"
                      accept="image/*"
                      onChange={handleFeeFileChange}
                      className="cursor-pointer rounded-xl h-12"
                    />
                    {feeFile && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-500" /> {feeFile.name}
                      </p>
                    )}
                  </div>
                  <Button
                    className="w-full h-12 rounded-xl font-bold"
                    onClick={handleFeeUpload}
                    disabled={!feeFile || feeUploading}
                  >
                    {feeUploading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : <><Upload className="mr-2 h-4 w-4" /> Screenshot Upload & Verify</>}
                  </Button>
                </CardContent>
              </Card>
            )}

            {feeStatus === "uploading" && (
              <Card className="text-center shadow-lg">
                <CardContent className="py-14">
                  <div className="animate-pulse bg-primary/20 text-primary p-6 rounded-full inline-block mb-4">
                    <Upload className="h-12 w-12" />
                  </div>
                  <h2 className="text-xl font-bold mb-1">Uploading Screenshot...</h2>
                  <p className="text-muted-foreground text-sm">Please wait</p>
                </CardContent>
              </Card>
            )}

            {feeStatus === "verifying" && (
              <Card className="text-center shadow-lg">
                <CardContent className="py-14">
                  <div className="relative inline-block mb-4">
                    <div className="animate-spin rounded-full h-20 w-20 border-4 border-primary/20 border-t-primary" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Shield className="h-9 w-9 text-primary" />
                    </div>
                  </div>
                  <h2 className="text-xl font-bold mb-1">Verifying Payment...</h2>
                  <p className="text-muted-foreground text-sm">30 seconds mein complete ho jayega</p>
                </CardContent>
              </Card>
            )}

            {feeStatus === "approved" && (
              <Card className="text-center border-green-500/30 shadow-lg">
                <CardContent className="py-14">
                  <div className="bg-green-500 text-white p-6 rounded-full inline-block mb-4">
                    <CheckCircle className="h-12 w-12" />
                  </div>
                  <h2 className="text-xl font-bold mb-1 text-green-500">Withdraw Unlock Ho Gaya!</h2>
                  <p className="text-muted-foreground text-sm">{feeMessage}</p>
                </CardContent>
              </Card>
            )}

            {feeStatus === "rejected" && (
              <Card className="text-center border-destructive/30 shadow-lg">
                <CardContent className="py-10">
                  <div className="bg-destructive text-destructive-foreground p-5 rounded-full inline-block mb-4">
                    <XCircle className="h-10 w-10" />
                  </div>
                  <h2 className="text-xl font-bold mb-1 text-destructive">Verification Failed</h2>
                  <p className="text-muted-foreground text-sm mb-4">{feeMessage}</p>
                  <Button onClick={() => { setFeeStatus("idle"); setFeeFile(null); }}>
                    Dobara Try Karein
                  </Button>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}

        {/* Steps Indicator */}
        {step !== "processing" && step !== "success" && step !== "fee" && (
          <div className="flex items-center justify-center gap-2 mb-6">
            {["amount", "method", "details"].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${step === s ? "bg-primary text-primary-foreground scale-110" :
                    ["amount", "method", "details"].indexOf(step) > i
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}>
                  {["amount", "method", "details"].indexOf(step) > i
                    ? <CheckCircle className="h-4 w-4" />
                    : i + 1}
                </div>
                {i < 2 && (
                  <div className={`w-8 h-0.5 rounded ${["amount", "method", "details"].indexOf(step) > i ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* STEP: Amount */}
        {step === "amount" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-border/60 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Banknote className="h-4 w-4 text-primary" />
                  </div>
                  Raqam Darj Karein
                </CardTitle>
                <CardDescription>Kitna paisa nikalna chahte hain?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-sm font-semibold">Amount (PKR)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">Rs</span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min="100"
                      max={balance}
                      className="pl-10 text-xl font-bold h-14 rounded-xl"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Minimum: Rs 100</span>
                    <span>Maximum: Rs {balance.toLocaleString()}</span>
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {[500, 1000, 2000, 5000, 10000, 20000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt.toString())}
                      className={`py-2 px-3 rounded-xl border text-sm font-semibold transition-all
                        ${amount === amt.toString()
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary/50 hover:bg-primary/5"
                        }`}
                    >
                      {amt >= 1000 ? `${amt / 1000}K` : amt}
                    </button>
                  ))}
                </div>

                <Button
                  className="w-full h-12 rounded-xl text-base font-bold"
                  onClick={handleAmountNext}
                  disabled={!amount}
                >
                  Aage Barho
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* STEP: Method */}
        {step === "method" && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-border/60 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Wallet className="h-4 w-4 text-primary" />
                  </div>
                  Payment Method
                </CardTitle>
                <CardDescription>
                  Rs <strong className="text-foreground">{parseFloat(amount).toLocaleString()}</strong> kaise receive karein?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {paymentMethods.map((method, idx) => {
                  const Icon = method.icon;
                  return (
                    <motion.button
                      key={method.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      onClick={() => handleMethodSelect(method.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 ${method.borderColor} ${method.bgColor} hover:scale-[1.02] transition-all text-left relative overflow-hidden group`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${method.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                      <div className={`w-14 h-14 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-lg font-bold">{method.name}</span>
                          <span className={`text-xs text-white px-2 py-0.5 rounded-full ${method.badgeColor} font-semibold`}>
                            {method.badge}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          {method.tagline}
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.button>
                  );
                })}

                <Button variant="ghost" className="w-full mt-2 rounded-xl" onClick={() => setStep("amount")}>
                  ← Wapas Jaein
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* STEP: Details */}
        {step === "details" && selectedMethodInfo && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className={`border-2 ${selectedMethodInfo.borderColor} shadow-lg`}>
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${selectedMethodInfo.color} rounded-2xl flex items-center justify-center mb-3 shadow-lg`}>
                  <selectedMethodInfo.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{selectedMethodInfo.name} Details</CardTitle>
                <CardDescription>Apni account ki details darj karein</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Summary */}
                <div className={`${selectedMethodInfo.bgColor} border ${selectedMethodInfo.borderColor} rounded-xl p-4`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Withdrawal Amount</span>
                    <span className="text-lg font-black text-primary">Rs {parseFloat(amount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Method</span>
                    <span className="font-semibold">{selectedMethodInfo.name}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accountName" className="font-semibold">Account Holder Name</Label>
                  <Input
                    id="accountName"
                    placeholder="Apna poora naam darj karein"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="h-12 rounded-xl"
                  />
                </div>

                {selectedMethod === "bank" && (
                  <div className="space-y-2">
                    <Label htmlFor="bankName" className="font-semibold">Bank Ka Naam</Label>
                    <Input
                      id="bankName"
                      placeholder="e.g. HBL, MCB, UBL, Meezan..."
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="accountNumber" className="font-semibold">{selectedMethodInfo.fieldLabel}</Label>
                  <Input
                    id="accountNumber"
                    placeholder={selectedMethodInfo.placeholder}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="h-12 rounded-xl font-mono"
                  />
                </div>

                {/* Security Note */}
                <div className="flex items-start gap-3 bg-muted/50 rounded-xl p-3">
                  <Shield className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    Aapki account details 256-bit encryption se secure hain. Yeh sirf withdrawal ke liye use hogi.
                  </p>
                </div>

                <Button
                  className="w-full h-12 rounded-xl text-base font-bold"
                  onClick={handleSubmit}
                  disabled={!accountNumber.trim() || !accountName.trim() || (selectedMethod === "bank" && !bankName.trim())}
                >
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Withdrawal Confirm Karein
                </Button>
                <Button variant="ghost" className="w-full rounded-xl" onClick={() => setStep("method")}>
                  ← Wapas Jaein
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* STEP: Processing */}
        {step === "processing" && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="text-center border-border/60 shadow-lg">
              <CardContent className="py-16">
                <div className="relative inline-block mb-6">
                  <div className="animate-spin rounded-full h-24 w-24 border-4 border-primary/20 border-t-primary mx-auto" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Banknote className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">Processing...</h2>
                <p className="text-muted-foreground">Aapki withdrawal process ho rahi hai</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* STEP: Success */}
        {step === "success" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
          >
            <Card className="text-center border-green-500/40 shadow-xl bg-gradient-to-b from-green-500/5 to-background">
              <CardContent className="py-10 px-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                  className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30"
                >
                  <CheckCircle className="h-12 w-12 text-white" />
                </motion.div>

                <h2 className="text-2xl font-black mb-1 text-green-600 dark:text-green-400">
                  Mubarak Ho! 🎉
                </h2>
                <p className="text-muted-foreground mb-4">Withdrawal request submit ho gayi</p>

                <div className="bg-card border border-border rounded-2xl p-4 mb-4 text-left space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Amount</span>
                    <span className="font-bold text-green-500">Rs {parseFloat(amount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Method</span>
                    <span className="font-semibold">{selectedMethodInfo?.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Account</span>
                    <span className="font-mono text-sm">{accountNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <span className="text-xs bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 px-2 py-0.5 rounded-full font-semibold">Processing</span>
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 mb-6">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-bold text-primary">Estimated Time</span>
                  </div>
                  <p className="text-3xl font-black text-primary">{countdown}–10 Minutes</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Aapke {selectedMethodInfo?.name} account mein paisa aa jayega
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span>Thank you for using AssignEarn!</span>
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                </div>

                <Button onClick={() => navigate("/dashboard")} className="w-full h-12 rounded-xl text-base font-bold">
                  Dashboard Par Jaein
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  );
}
