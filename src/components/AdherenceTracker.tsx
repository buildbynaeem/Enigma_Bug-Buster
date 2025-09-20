import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, XCircle, Clock, Calendar, TrendingUp, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

interface AdherenceLog {
  time: string;
  medication_name: string;
  dosage: string;
  status: "taken" | "missed" | "pending";
  timestamp: Date;
}

export const AdherenceTracker = () => {
  const [adherenceLogs, setAdherenceLogs] = useState<AdherenceLog[]>([
    {
      time: "09:00",
      medication_name: "Metformin",
      dosage: "500mg",
      status: "taken",
      timestamp: new Date(2025, 8, 21, 9, 0)
    },
    {
      time: "21:00",
      medication_name: "Metformin", 
      dosage: "500mg",
      status: "missed",
      timestamp: new Date(2025, 8, 21, 21, 0)
    },
    {
      time: "09:00",
      medication_name: "Lisinopril",
      dosage: "10mg", 
      status: "taken",
      timestamp: new Date(2025, 8, 21, 9, 15)
    },
    {
      time: "09:00",
      medication_name: "Metformin",
      dosage: "500mg",
      status: "pending",
      timestamp: new Date(2025, 8, 22, 9, 0)
    },
    {
      time: "09:00",
      medication_name: "Lisinopril",
      dosage: "10mg",
      status: "pending", 
      timestamp: new Date(2025, 8, 22, 9, 15)
    }
  ]);

  const markAsTaken = (index: number) => {
    const updated = [...adherenceLogs];
    updated[index].status = "taken";
    setAdherenceLogs(updated);
    toast.success(`Marked ${updated[index].medication_name} as taken`);
  };

  const markAsMissed = (index: number) => {
    const updated = [...adherenceLogs];
    updated[index].status = "missed";
    setAdherenceLogs(updated);
    toast.error(`Marked ${updated[index].medication_name} as missed`);
  };

  const calculateAdherence = () => {
    const completedDoses = adherenceLogs.filter(log => log.status === "taken").length;
    const totalDoses = adherenceLogs.filter(log => log.status !== "pending").length;
    return totalDoses > 0 ? Math.round((completedDoses / totalDoses) * 100) : 0;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "taken":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "missed":
        return <XCircle className="h-4 w-4 text-destructive" />;
      case "pending":
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "taken":
        return <Badge className="bg-success/10 text-success border-success/20">Taken</Badge>;
      case "missed":
        return <Badge variant="destructive">Missed</Badge>;
      case "pending":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Pending</Badge>;
      default:
        return null;
    }
  };

  const adherencePercent = calculateAdherence();
  const pendingDoses = adherenceLogs.filter(log => log.status === "pending");

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <div className="text-2xl font-bold">{adherencePercent}%</div>
                <div className="text-sm text-muted-foreground">Adherence Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {adherenceLogs.filter(log => log.status === "taken").length}
                </div>
                <div className="text-sm text-muted-foreground">Doses Taken</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-warning/10 rounded-lg">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <div className="text-2xl font-bold">{pendingDoses.length}</div>
                <div className="text-sm text-muted-foreground">Pending Doses</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Doses */}
      {pendingDoses.length > 0 && (
        <Card className="border-warning/50 bg-warning/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-5 w-5" />
              Pending Doses
            </CardTitle>
            <CardDescription>
              You have {pendingDoses.length} dose(s) pending confirmation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingDoses.map((dose, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-card border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Clock className="h-5 w-5 text-warning" />
                    <div>
                      <div className="font-medium">{dose.medication_name} {dose.dosage}</div>
                      <div className="text-sm text-muted-foreground">
                        Due at {dose.time} • {dose.timestamp.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => markAsTaken(adherenceLogs.findIndex(log => log === dose))}
                      className="gap-2"
                    >
                      <CheckCircle className="h-3 w-3" />
                      Taken
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => markAsMissed(adherenceLogs.findIndex(log => log === dose))}
                      className="gap-2"
                    >
                      <XCircle className="h-3 w-3" />
                      Missed
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Adherence History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Adherence History
          </CardTitle>
          <CardDescription>
            Track your medication adherence over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Adherence</span>
                <span>{adherencePercent}%</span>
              </div>
              <Progress value={adherencePercent} className="h-2" />
            </div>

            <div className="space-y-3">
              {adherenceLogs.map((log, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(log.status)}
                    <div>
                      <div className="font-medium">{log.medication_name} {log.dosage}</div>
                      <div className="text-sm text-muted-foreground">
                        {log.timestamp.toLocaleDateString()} at {log.time}
                      </div>
                    </div>
                  </div>
                  
                  {getStatusBadge(log.status)}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Medication adherence is important for your health. If you're having trouble remembering doses, 
          consider adding family members to your Care Circle for additional support.
        </AlertDescription>
      </Alert>
    </div>
  );
};