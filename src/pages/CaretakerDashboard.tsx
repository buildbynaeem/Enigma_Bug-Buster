import { CaretakerDashboard as CaretakerDashboardComponent } from "@/components/CaretakerDashboard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const CaretakerDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to MediGuide
                </Button>
              </Link>
              <div className="h-6 w-px bg-border mx-2" />
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-primary to-medical-green rounded-xl">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-medical-green bg-clip-text text-transparent">
                    Caretaker Portal
                  </h1>
                  <p className="text-sm text-muted-foreground">Monitor and support medication adherence</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Shield className="h-4 w-4" />
              HIPAA Compliant
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <CaretakerDashboardComponent />
    </div>
  );
};

export default CaretakerDashboard;