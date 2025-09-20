import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar, Clock, Plus, Bell, Check, CalendarPlus } from "lucide-react";
import { toast } from "sonner";
import { useGoogleCalendar } from "@/hooks/useGoogleCalendar";

interface Medication {
  medication_name: string;
  dosage: string;
  frequency: string;
  times_per_day: number;
  plain_english: string;
  food_timing?: string; // "before_food", "after_food", "with_food", or "anytime"
}

interface ScheduledDose {
  time: string;
  medication_name: string;
  dosage: string;
  scheduled: boolean;
  food_timing?: string;
}

interface MedicationSchedulerProps {
  medications: Medication[];
}

export const MedicationScheduler = ({ medications }: MedicationSchedulerProps) => {
  const [scheduledDoses, setScheduledDoses] = useState<ScheduledDose[]>([]);
  const [startTime, setStartTime] = useState("09:00");
  
  const {
    isSignedIn,
    isLoading,
    signIn,
    signOut,
    createMedicationSchedule
  } = useGoogleCalendar();

  const generateSchedule = () => {
    if (medications.length === 0) {
      toast.error("Please decode a prescription first");
      return;
    }

    const schedule: ScheduledDose[] = [];
    const today = new Date();
    today.setHours(parseInt(startTime.split(':')[0]), parseInt(startTime.split(':')[1]), 0, 0);

    medications.forEach(med => {
      const timesPerDay = med.times_per_day;
      const hoursApart = 24 / timesPerDay;

      for (let i = 0; i < timesPerDay; i++) {
        const doseTime = new Date(today);
        doseTime.setHours(doseTime.getHours() + (i * hoursApart));
        
        schedule.push({
          time: doseTime.toTimeString().slice(0, 5),
          medication_name: med.medication_name,
          dosage: med.dosage,
          scheduled: false,
          food_timing: med.food_timing
        });
      }
    });

    schedule.sort((a, b) => a.time.localeCompare(b.time));
    setScheduledDoses(schedule);
    toast.success("Medication schedule generated!");
  };

  const toggleReminder = (index: number) => {
    const updated = [...scheduledDoses];
    updated[index].scheduled = !updated[index].scheduled;
    setScheduledDoses(updated);
    
    if (updated[index].scheduled) {
      toast.success(`Reminder set for ${updated[index].medication_name} at ${updated[index].time}`);
    } else {
      toast.info(`Reminder removed for ${updated[index].medication_name}`);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Medication Scheduler
          </CardTitle>
          <CardDescription>
            Create a personalized schedule for your medications with automatic reminders
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Google Calendar Integration */}
          <div className="p-4 border rounded-lg bg-muted/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CalendarPlus className="h-4 w-4 text-primary" />
                <span className="font-medium">Google Calendar Integration</span>
              </div>
              {isSignedIn ? (
                <Badge variant="default" className="gap-1">
                  <Check className="h-3 w-3" />
                  Connected
                </Badge>
              ) : (
                <Badge variant="outline">Not Connected</Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {!isSignedIn ? (
                <Button
                  onClick={signIn}
                  disabled={isLoading}
                  size="sm"
                  variant="outline"
                  className="gap-2"
                >
                  <CalendarPlus className="h-3 w-3" />
                  Connect to Google Calendar
                </Button>
              ) : (
                <Button
                  onClick={signOut}
                  disabled={isLoading}
                  size="sm"
                  variant="outline"
                  className="gap-2"
                >
                  Disconnect
                </Button>
              )}
              
              {isSignedIn && scheduledDoses.length > 0 && (
                <Button
                  onClick={async () => {
                    const medicationGroups = scheduledDoses.reduce((acc, dose) => {
                      if (!acc[dose.medication_name]) {
                        acc[dose.medication_name] = {
                          dosage: dose.dosage,
                          times: [],
                          food_timing: dose.food_timing
                        };
                      }
                      acc[dose.medication_name].times.push(dose.time);
                      return acc;
                    }, {} as Record<string, { dosage: string; times: string[]; food_timing?: string }>);

                    for (const [medName, medData] of Object.entries(medicationGroups)) {
                      await createMedicationSchedule(
                        medName,
                        medData.dosage,
                        medData.times,
                        medData.food_timing
                      );
                    }
                  }}
                  disabled={isLoading}
                  size="sm"
                  className="gap-2"
                >
                  <CalendarPlus className="h-3 w-3" />
                  Add to Calendar
                </Button>
              )}
            </div>
            
            <p className="text-xs text-muted-foreground mt-2">
              {isSignedIn 
                ? "Create calendar events for your medication reminders with automatic notifications."
                : "Connect your Google Calendar to automatically create medication reminders."
              }
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div className="flex-1">
              <Button 
                onClick={generateSchedule}
                disabled={medications.length === 0}
                className="gap-2 mt-6"
              >
                <Plus className="h-4 w-4" />
                Generate Schedule
              </Button>
            </div>
          </div>

          {medications.length === 0 && (
            <Alert>
              <AlertDescription>
                No medications found. Please decode a prescription first in the Decode tab.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {scheduledDoses.length > 0 && (
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-success" />
              Daily Schedule
            </CardTitle>
            <CardDescription>
              Your personalized medication schedule for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {scheduledDoses.map((dose, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold">{dose.time}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(`2000-01-01T${dose.time}`).toLocaleTimeString([], {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-medium">{dose.medication_name}</div>
                      <div className="flex gap-2 items-center mt-1">
                        <span className="text-sm text-muted-foreground">{dose.dosage}</span>
                        {dose.food_timing && (
                          <Badge 
                            variant={
                              dose.food_timing === 'before_food' ? 'destructive' : 
                              dose.food_timing === 'after_food' ? 'default' : 
                              dose.food_timing === 'with_food' ? 'secondary' : 'outline'
                            } 
                            className="text-xs"
                          >
                            {dose.food_timing === 'before_food' ? '🍽️ Before Food' :
                             dose.food_timing === 'after_food' ? '🍽️ After Food' :
                             dose.food_timing === 'with_food' ? '🍽️ With Food' :
                             '⏰ Anytime'}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {dose.scheduled && (
                      <Badge variant="default" className="gap-1">
                        <Bell className="h-3 w-3" />
                        Reminder Set
                      </Badge>
                    )}
                    
                    <Button
                      variant={dose.scheduled ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleReminder(index)}
                      className="gap-2"
                    >
                      {dose.scheduled ? (
                        <>
                          <Check className="h-3 w-3" />
                          Scheduled
                        </>
                      ) : (
                        <>
                          <Bell className="h-3 w-3" />
                          Set Reminder
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <Alert className="mt-4">
              <AlertDescription>
                Reminders will be sent at the scheduled times. Make sure to enable notifications for this app.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}
    </div>
  );
};