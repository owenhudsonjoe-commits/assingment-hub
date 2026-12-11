import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { LiveNotifications } from "@/components/LiveNotifications";

interface Assignment {
  id: string;
  title: string;
  topic: string;
  page_count: number;
  earning_amount: number;
  deadline: string;
  is_completed: boolean;
  created_at: string;
}

export default function Assignments() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loadingAssignments, setLoadingAssignments] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchAssignments();
    }
  }, [user]);

  const fetchAssignments = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("assignments")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setAssignments(data);
    }
    setLoadingAssignments(false);
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 0) return "Expired";
    if (hours < 24) return `${hours} hours left`;
    return `${Math.floor(hours / 24)} days left`;
  };

  const pendingAssignments = assignments.filter(a => !a.is_completed);
  const completedAssignments = assignments.filter(a => a.is_completed);

  if (loading || loadingAssignments) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading assignments...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-primary">My Assignments</h1>
            <p className="text-sm text-muted-foreground">View and submit your work</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {assignments.length === 0 ? (
            <Card className="text-center">
              <CardContent className="py-12">
                <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-bold mb-2">No Assignments Yet</h2>
                <p className="text-muted-foreground mb-6">
                  Select any free plan to receive your first assignment
                </p>
                <Button onClick={() => navigate("/plans")}>
                  View Plans
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {pendingAssignments.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-warning" />
                    Pending Assignments ({pendingAssignments.length})
                  </h2>
                  <div className="space-y-4">
                    {pendingAssignments.map((assignment) => (
                      <Card 
                        key={assignment.id}
                        className="border-warning/30 hover:border-warning/50 cursor-pointer transition-colors"
                        onClick={() => navigate(`/assignments/${assignment.id}`)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-bold text-lg line-clamp-1">{assignment.title}</h3>
                              <p className="text-muted-foreground text-sm mt-1 line-clamp-1">
                                Topic: {assignment.topic}
                              </p>
                              <div className="flex items-center gap-4 mt-3">
                                <span className="text-sm bg-muted px-2 py-1 rounded">
                                  <FileText className="h-3 w-3 inline mr-1" />
                                  {assignment.page_count} pages
                                </span>
                                <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded font-medium">
                                  Rs {assignment.earning_amount}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-sm text-warning font-medium">
                                {formatDeadline(assignment.deadline)}
                              </span>
                              <Button className="mt-2 w-full" size="sm">
                                View & Submit
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {completedAssignments.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Completed ({completedAssignments.length})
                  </h2>
                  <div className="space-y-4">
                    {completedAssignments.map((assignment) => (
                      <Card 
                        key={assignment.id}
                        className="border-primary/20 bg-primary/5 cursor-pointer hover:border-primary/40 transition-colors"
                        onClick={() => navigate(`/assignments/${assignment.id}`)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-bold text-lg line-clamp-1">{assignment.title}</h3>
                              <p className="text-muted-foreground text-sm mt-1 line-clamp-1">
                                Topic: {assignment.topic}
                              </p>
                              <div className="flex items-center gap-4 mt-3">
                                <span className="text-sm bg-muted px-2 py-1 rounded">
                                  <FileText className="h-3 w-3 inline mr-1" />
                                  {assignment.page_count} pages
                                </span>
                                <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded font-medium">
                                  Rs {assignment.earning_amount} earned
                                </span>
                              </div>
                            </div>
                            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                              Completed
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <LiveNotifications />
    </div>
  );
}
