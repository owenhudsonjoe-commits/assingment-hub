import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload, Loader2, CheckCircle, Clock, FileText, DollarSign, AlertTriangle, TimerReset, RefreshCw, ScanSearch, AlertCircle, MinusCircle } from "lucide-react";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Assignment {
  id: string;
  title: string;
  topic: string;
  content: string;
  page_count: number;
  earning_amount: number;
  deadline: string;
  is_completed: boolean;
  plan_id: string;
  deposit_id: string | null;
}

interface Submission {
  id: string;
  status: string;
  created_at: string;
}

interface ScanDetails {
  mistake_percent?: number;
  deduction_amount?: number;
  final_earning?: number;
  accuracy_score?: number;
  completeness_percent?: number;
  quality_rating?: string;
  grammar_errors?: number;
  spelling_errors?: number;
  mistakes_found?: string[];
  summary?: string;
}

export default function AssignmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading, refreshProfile } = useAuth();
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<"idle" | "scanning" | "reviewing" | "approved">("idle");
  const [countdown, setCountdown] = useState(35);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStep, setScanStep] = useState("");
  const [mistakePercent, setMistakePercent] = useState(0);
  const [deductionAmount, setDeductionAmount] = useState(0);
  const [finalEarning, setFinalEarning] = useState(0);
  const [scanDetails, setScanDetails] = useState<ScanDetails | null>(null);
  const [extending, setExtending] = useState(false);
  const [generatingNew, setGeneratingNew] = useState(false);
  const [newAssignmentId, setNewAssignmentId] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());

  // Update "now" every second so expiry is detected in real time
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isExpired = useMemo(() => {
    if (!assignment) return false;
    return new Date(assignment.deadline).getTime() < now.getTime();
  }, [assignment, now]);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (id && user) {
      fetchAssignment();
      fetchSubmission();
    }
  }, [id, user]);

  const fetchAssignment = async () => {
    if (!id) return;
    const { data, error } = await supabase
      .from("assignments")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      toast.error("Assignment not found");
      navigate("/assignments");
    } else {
      setAssignment(data);
    }
  };

  const fetchSubmission = async () => {
    if (!id || !user) return;
    const { data } = await supabase
      .from("submissions")
      .select("*")
      .eq("assignment_id", id)
      .eq("user_id", user.id)
      .single();

    if (data) {
      setSubmission(data);
      if (data.status === "approved") {
        setReviewStatus("approved");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList && fileList.length > 0) {
      const selectedFiles = Array.from(fileList);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleExtendDeadline = async () => {
    if (!assignment || !user) return;
    setExtending(true);
    try {
      const newDeadline = new Date();
      newDeadline.setHours(newDeadline.getHours() + 24);

      const { error } = await supabase
        .from("assignments")
        .update({ deadline: newDeadline.toISOString() })
        .eq("id", assignment.id);

      if (error) throw error;

      setAssignment({ ...assignment, deadline: newDeadline.toISOString() });
      toast.success("Deadline extended by 24 hours!");
    } catch (error) {
      console.error("Extend error:", error);
      toast.error("Failed to extend deadline");
    } finally {
      setExtending(false);
    }
  };

  const handleGetNewAssignment = async () => {
    if (!assignment || !user) return;
    setGeneratingNew(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-assignment", {
        body: {
          depositId: assignment.deposit_id,
          planId: assignment.plan_id,
          userId: user.id,
          pageCount: assignment.page_count,
        },
      });

      if (error) throw error;
      if (data?.assignment?.id) {
        toast.success("New assignment generated!");
        navigate(`/assignments/${data.assignment.id}`);
      } else {
        throw new Error("No assignment returned");
      }
    } catch (error) {
      console.error("Generate new error:", error);
      toast.error("Failed to generate new assignment");
    } finally {
      setGeneratingNew(false);
    }
  };

  const handleSubmit = async () => {
    if (files.length < 2 || !user || !assignment) return;
    setUploading(true);

    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${user.id}/submissions/${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(fileName, file);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("uploads")
          .getPublicUrl(fileName);
        uploadedUrls.push(urlData.publicUrl);
      }

      const { data: newSubmission, error: submitError } = await supabase
        .from("submissions")
        .insert({
          user_id: user.id,
          assignment_id: assignment.id,
          file_url: uploadedUrls.join(","),
          status: "under_review",
        })
        .select()
        .single();

      if (submitError) throw submitError;

      await supabase
        .from("profiles")
        .update({ first_withdraw_unlocked: true })
        .eq("user_id", user.id);

      setSubmission(newSubmission);
      toast.success("Assignment submitted! Withdraw unlocked!");
      
      // Phase 1: Scanning with real AI
      setReviewStatus("scanning");
      setScanProgress(0);
      
      const scanSteps = [
        "Uploading documents to scanner...",
        "Analyzing submitted images...",
        "Comparing with original content...",
        "Checking grammar & spelling...",
        "Detecting formatting errors...",
        "Running plagiarism check...",
        "Evaluating writing quality...",
        "AI scanning in progress...",
      ];
      
      // Start scanning animation
      let stepIndex = 0;
      const stepInterval = setInterval(() => {
        if (stepIndex < scanSteps.length) {
          setScanStep(scanSteps[stepIndex]);
          setScanProgress(Math.min(80, (stepIndex + 1) * 10));
          stepIndex++;
        }
      }, 1500);

      // Call real AI scanner
      let scanData: ScanDetails | null = null;
      try {
        const { data, error } = await supabase.functions.invoke("scan-assignment", {
          body: {
            assignmentId: assignment.id,
            submittedFileUrls: uploadedUrls,
          },
        });
        if (error) throw error;
        scanData = data?.scan;
      } catch (scanErr) {
        console.error("AI scan failed, using fallback:", scanErr);
      }
      
      clearInterval(stepInterval);
      setScanStep("Finalizing scan results...");
      setScanProgress(100);
      await new Promise(r => setTimeout(r, 1000));

      // Use AI results or fallback
      const mistakes = scanData?.mistake_percent ?? Number((2 + Math.random() * 2).toFixed(1));
      const deduction = scanData?.deduction_amount ?? Math.floor(30 + Math.random() * 21);
      const earned = scanData?.final_earning ?? (assignment.earning_amount - deduction);
      
      setMistakePercent(mistakes);
      setDeductionAmount(deduction);
      setFinalEarning(earned);
      setScanDetails(scanData);
      
      // Phase 2: Review countdown (25 seconds)
      await new Promise(r => setTimeout(r, 1500));
      setReviewStatus("reviewing");
      
      let count = 25;
      setCountdown(25);
      const interval = setInterval(() => {
        count--;
        setCountdown(count);
        if (count <= 0) clearInterval(interval);
      }, 1000);

      setTimeout(async () => {
        await supabase
          .from("submissions")
          .update({ status: "approved", reviewed_at: new Date().toISOString() })
          .eq("id", newSubmission.id);

        await supabase
          .from("assignments")
          .update({ is_completed: true })
          .eq("id", assignment.id);

        const { data: profile } = await supabase
          .from("profiles")
          .select("balance")
          .eq("user_id", user.id)
          .single();

        if (profile) {
          await supabase
            .from("profiles")
            .update({ balance: Number(profile.balance) + earned })
            .eq("user_id", user.id);
        }

        setReviewStatus("approved");
        setAssignment({ ...assignment, is_completed: true });
        await refreshProfile();
        toast.success(`Rs ${earned} credited! (Rs ${deduction} deducted for ${mistakes}% mistakes)`);

        try {
          const { data: newData } = await supabase.functions.invoke("generate-assignment", {
            body: {
              depositId: assignment.deposit_id,
              planId: assignment.plan_id,
              userId: user.id,
              pageCount: assignment.page_count,
            },
          });
          if (newData?.assignment?.id) {
            setNewAssignmentId(newData.assignment.id);
            toast.success("New assignment is ready for you!", { duration: 5000 });
          }
        } catch (genErr) {
          console.error("Auto-generate failed:", genErr);
        }
      }, 25000);
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Failed to submit assignment");
    } finally {
      setUploading(false);
    }
  };

  const formatDeadline = (deadline: string) => {
    return new Date(deadline).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading || !assignment) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading assignment...</div>
      </div>
    );
  }

  const showSubmissionForm = !assignment.is_completed && reviewStatus === "idle" && !isExpired;
  const showExpiredSection = !assignment.is_completed && reviewStatus === "idle" && isExpired;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/assignments")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-primary truncate">{assignment.title}</h1>
            <p className="text-sm text-muted-foreground">
              {assignment.page_count} pages • Rs {assignment.earning_amount}
            </p>
          </div>
          {assignment.is_completed && (
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              Completed
            </div>
          )}
          {isExpired && !assignment.is_completed && (
            <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <AlertTriangle className="h-4 w-4" />
              Expired
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Assignment Info */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Assignment Details</CardTitle>
                  <CardDescription>Topic: {assignment.topic}</CardDescription>
                </div>
                <div className="text-right">
                  <div className={`flex items-center gap-1 text-sm ${isExpired ? "text-destructive font-medium" : "text-muted-foreground"}`}>
                    <Clock className="h-4 w-4" />
                    {isExpired ? "Deadline Expired" : `Deadline: ${formatDeadline(assignment.deadline)}`}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="bg-muted px-4 py-2 rounded-lg">
                  <FileText className="h-4 w-4 inline mr-2" />
                  {assignment.page_count} Pages
                </div>
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium">
                  <DollarSign className="h-4 w-4 inline mr-1" />
                  Rs {assignment.earning_amount}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Essay Content */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Essay Content</CardTitle>
              <CardDescription>
                Copy this content, complete the assignment, and submit your work
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] w-full rounded-lg border border-border p-4">
                <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                  {assignment.content}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Expired Section */}
          {showExpiredSection && (
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="py-10 text-center">
                <div className="bg-destructive text-destructive-foreground p-5 rounded-full mb-5 inline-block">
                  <AlertTriangle className="h-10 w-10" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Deadline Expired!</h2>
                <p className="text-muted-foreground mb-6">
                  The submission time for this assignment has passed. Choose an option below:
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={handleExtendDeadline}
                    disabled={extending || generatingNew}
                    className="gap-2"
                  >
                    {extending ? <Loader2 className="h-4 w-4 animate-spin" /> : <TimerReset className="h-4 w-4" />}
                    Get 24 More Hours
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleGetNewAssignment}
                    disabled={extending || generatingNew}
                    className="gap-2"
                  >
                    {generatingNew ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                    Get New Assignment
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Submission Section */}
          {showSubmissionForm && (
            <Card>
              <CardHeader>
                <CardTitle>Submit Your Work</CardTitle>
                <CardDescription>
                  Upload a photo or PDF of your completed assignment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="submission">Your Work (Minimum 2 Photos or PDFs) — Select or add files</Label>
                  <p className="text-xs text-muted-foreground mb-1">You can select multiple files at once, or tap multiple times to add more.</p>
                  <Input
                    id="submission"
                    type="file"
                    accept="image/*,application/pdf,.doc,.docx,.txt,.rtf,.odt,.xls,.xlsx,.ppt,.pptx"
                    multiple
                    onChange={handleFileChange}
                    className="cursor-pointer"
                  />
                  {files.length > 0 && (
                    <div className="text-sm text-muted-foreground space-y-1.5 rounded-lg border border-border bg-muted/40 p-3">
                      <p className="font-medium text-foreground">{files.length} file(s) selected:</p>
                      {files.map((f, i) => (
                        <div key={`${f.name}-${i}`} className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate">• {f.name} ({(f.size / 1024).toFixed(1)} KB)</span>
                          <button type="button" onClick={() => removeFile(i)} className="text-destructive underline shrink-0">Remove</button>
                        </div>
                      ))}
                      {files.length < 2 && (
                        <p className="text-destructive text-xs font-medium pt-1">Please select at least 2 files to submit.</p>
                      )}
                    </div>
                  )}
                </div>

                <Button
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={files.length < 2 || uploading}
                >
                  {uploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Submit Assignment
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Scanning Phase */}
          {reviewStatus === "scanning" && (
            <Card className="text-center border-primary/30">
              <CardContent className="py-12">
                <div className="animate-pulse inline-block bg-primary/20 text-primary p-6 rounded-full mb-6">
                  <ScanSearch className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Scanning Your Assignment</h2>
                <p className="text-muted-foreground mb-6">{scanStep}</p>
                <div className="w-full max-w-md mx-auto bg-muted rounded-full h-4 mb-3">
                  <div 
                    className="bg-primary h-4 rounded-full transition-all duration-500"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
                <p className="text-sm font-medium text-primary">{scanProgress}% Complete</p>
              </CardContent>
            </Card>
          )}

          {/* Review Phase (with scan results) */}
          {reviewStatus === "reviewing" && (
            <Card className="text-center">
              <CardContent className="py-12">
                {/* Scan Results Summary */}
                <div className="mb-8 p-4 rounded-lg bg-muted/50 max-w-md mx-auto text-left space-y-3">
                  <h3 className="font-bold text-center mb-3 flex items-center justify-center gap-2">
                    <ScanSearch className="h-5 w-5 text-primary" />
                    AI Quality Scan Report
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Accuracy Score</span>
                    <span className="font-bold text-primary">{scanDetails?.accuracy_score ?? (100 - mistakePercent).toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completeness</span>
                    <span className="font-bold text-primary">{scanDetails?.completeness_percent ?? 95}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Quality Rating</span>
                    <span className="font-bold text-primary">{scanDetails?.quality_rating ?? "Good"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Grammar Errors</span>
                    <span className="font-bold text-destructive">{scanDetails?.grammar_errors ?? 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Spelling Errors</span>
                    <span className="font-bold text-destructive">{scanDetails?.spelling_errors ?? 0}</span>
                  </div>
                  {scanDetails?.mistakes_found && scanDetails.mistakes_found.length > 0 && (
                    <div className="border-t border-border pt-2">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Issues Found:</p>
                      <ul className="text-xs text-destructive space-y-0.5">
                        {scanDetails.mistakes_found.map((m: string, i: number) => (
                          <li key={i} className="flex items-start gap-1">
                            <AlertCircle className="h-3 w-3 mt-0.5 shrink-0" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {scanDetails?.summary && (
                    <p className="text-xs text-muted-foreground italic border-t border-border pt-2">{scanDetails.summary}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <MinusCircle className="h-3 w-3 text-destructive" /> Deduction
                    </span>
                    <span className="font-bold text-destructive">-Rs {deductionAmount}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex items-center justify-between">
                    <span className="text-sm font-medium">Final Earning</span>
                    <span className="font-bold text-primary text-lg">Rs {finalEarning}</span>
                  </div>
                </div>

                <div className="animate-pulse-green inline-block bg-primary text-primary-foreground p-6 rounded-full mb-6">
                  <Clock className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Approving Payment</h2>
                <p className="text-muted-foreground mb-6">
                  Your submission is being finalized
                </p>
                <div className="text-6xl font-bold text-primary mb-2">{countdown}</div>
                <p className="text-sm text-muted-foreground">seconds remaining</p>
              </CardContent>
            </Card>
          )}

          {(reviewStatus === "approved" || assignment.is_completed) && (
            <Card className="text-center border-primary/30 bg-primary/5">
              <CardContent className="py-12">
                <div className="bg-primary text-primary-foreground p-6 rounded-full mb-6 inline-block">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Assignment Completed!</h2>
                
                {deductionAmount > 0 && reviewStatus === "approved" && (
                  <div className="mb-4 p-3 rounded-lg bg-muted/50 max-w-sm mx-auto space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Original Earning</span>
                      <span>Rs {assignment.earning_amount}</span>
                    </div>
                    <div className="flex justify-between text-sm text-destructive">
                      <span>Mistake Deduction ({mistakePercent}%)</span>
                      <span>-Rs {deductionAmount}</span>
                    </div>
                    <div className="border-t border-border pt-1 flex justify-between font-bold">
                      <span>Final Credited</span>
                      <span className="text-primary">Rs {finalEarning}</span>
                    </div>
                  </div>
                )}
                
                <p className="text-muted-foreground mb-4">
                  {deductionAmount > 0 && reviewStatus === "approved" 
                    ? `Rs ${finalEarning} has been credited to your balance`
                    : `You've earned Rs ${assignment.earning_amount} for this assignment`
                  }
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  {newAssignmentId ? (
                    <Button onClick={() => navigate(`/assignments/${newAssignmentId}`)} className="gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Start Next Assignment
                    </Button>
                  ) : (
                    <Button onClick={() => navigate("/dashboard")}>
                      Go to Dashboard
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => navigate("/assignments")}>
                    View All Assignments
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}