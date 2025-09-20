import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Users, Plus, Mail, Phone, Shield, UserCheck, Share2, Bell, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

interface CareCircleMember {
  id: string;
  name: string;
  email: string;
  role: "family" | "caregiver" | "doctor" | "pharmacist";
  status: "invited" | "active" | "pending";
  permissions: string[];
}

export const CareCircle = () => {
  const [members, setMembers] = useState<CareCircleMember[]>([
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "dr.johnson@clinic.com",
      role: "doctor",
      status: "active",
      permissions: ["view_schedule", "view_adherence", "receive_alerts"]
    },
    {
      id: "2", 
      name: "Mom",
      email: "mom@email.com",
      role: "family",
      status: "active",
      permissions: ["view_schedule", "receive_alerts"]
    },
    {
      id: "3",
      name: "Jane Smith",
      email: "jane@email.com", 
      role: "caregiver",
      status: "pending",
      permissions: ["view_schedule", "view_adherence"]
    }
  ]);

  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<CareCircleMember["role"]>("family");

  const addMember = () => {
    if (!newMemberEmail.trim()) {
      toast.error("Please enter an email address");
      return;
    }

    const newMember: CareCircleMember = {
      id: Date.now().toString(),
      name: newMemberEmail.split('@')[0], // Extract name from email
      email: newMemberEmail,
      role: newMemberRole,
      status: "invited",
      permissions: ["view_schedule"]
    };

    setMembers([...members, newMember]);
    setNewMemberEmail("");
    toast.success(`Invitation sent to ${newMemberEmail}`);
  };

  const removeMember = (id: string) => {
    setMembers(members.filter(member => member.id !== id));
    toast.success("Member removed from care circle");
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "doctor":
        return "👩‍⚕️";
      case "family":
        return "👨‍👩‍👧‍👦";
      case "caregiver":
        return "🤝";
      case "pharmacist":
        return "💊";
      default:
        return "👤";
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "doctor":
        return "default";
      case "family":
        return "secondary";
      case "caregiver":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success/10 text-success border-success/20">Active</Badge>;
      case "pending":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Pending</Badge>;
      case "invited":
        return <Badge variant="outline">Invited</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Add New Member */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Add Care Circle Member
          </CardTitle>
          <CardDescription>
            Invite family members, caregivers, or healthcare providers to support your medication journey
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Email Address</label>
              <Input
                type="email"
                placeholder="Enter email address"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Role</label>
              <select 
                value={newMemberRole}
                onChange={(e) => setNewMemberRole(e.target.value as CareCircleMember["role"])}
                className="px-3 py-2 border rounded-lg"
              >
                <option value="family">Family Member</option>
                <option value="caregiver">Caregiver</option>
                <option value="doctor">Doctor</option>
                <option value="pharmacist">Pharmacist</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <Button onClick={addMember} className="gap-2">
                <Mail className="h-4 w-4" />
                Send Invite
              </Button>
            </div>
          </div>

          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Invitations require your explicit consent and members can only access information you've shared.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Current Members */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Care Circle Members ({members.length})
          </CardTitle>
          <CardDescription>
            People who can help support your medication adherence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>
                      {getRoleIcon(member.role)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      {member.email}
                    </div>
                    <div className="flex gap-2 mt-1">
                      <Badge variant={getRoleBadgeVariant(member.role)}>
                        {member.role}
                      </Badge>
                      {getStatusBadge(member.status)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {member.status === "active" && (
                    <Button variant="outline" size="sm" className="gap-2">
                      <Share2 className="h-3 w-3" />
                      Share Status
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => removeMember(member.id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}

            {members.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No care circle members yet</p>
                <p className="text-sm">Add family members or caregivers to get started</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Sharing & Permissions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Sharing & Privacy
          </CardTitle>
          <CardDescription>
            Control what information your care circle can access
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="font-medium">Medication Schedule</div>
                <div className="text-sm text-muted-foreground">
                  Share your daily medication schedule with care circle
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <UserCheck className="h-3 w-3" />
                Shared
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="font-medium">Adherence Reports</div>
                <div className="text-sm text-muted-foreground">
                  Allow access to medication adherence tracking
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <UserCheck className="h-3 w-3" />
                Shared
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="font-medium">Missed Dose Alerts</div>
                <div className="text-sm text-muted-foreground">
                  Notify care circle when doses are missed
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Bell className="h-3 w-3" />
                Enabled
              </Button>
            </div>
          </div>

          <Alert className="mt-4">
            <Shield className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between">
              <span>All shared data is encrypted and HIPAA compliant. You can revoke access at any time.</span>
              <Link to="/caretaker">
                <Button variant="outline" size="sm" className="gap-2 ml-4">
                  <ExternalLink className="h-3 w-3" />
                  View Caretaker Dashboard
                </Button>
              </Link>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
};