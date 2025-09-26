import { useState } from "react";
import { Phone, MapPin, User, Clock, Shield, AlertTriangle, CheckCircle, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useSOSStore } from "../store/sosStore";  // ye same store as AdminPanel
const { addSOS } = useSOSStore();


const SOSInterface = () => {
  const [sosActive, setSosActive] = useState(false);
  const [emergencyType, setEmergencyType] = useState<string | null>(null);

  const emergencyTypes = [
    { id: "medical", label: "Medical Emergency", icon: Heart, color: "emergency" },
    { id: "accident", label: "Accident", icon: AlertTriangle, color: "warning" },
    { id: "lost", label: "Lost/Stranded", icon: MapPin, color: "safe" },
    { id: "security", label: "Security Threat", icon: Shield, color: "emergency" },
  ];

  const emergencyContacts = [
    { name: "Emergency Services", number: "911", type: "Primary", distance: "0.8 km" },
    { name: "Tourist Police", number: "+1-555-0199", type: "Specialized", distance: "1.2 km" },
    { name: "Medical Center", number: "+1-555-0156", type: "Medical", distance: "2.1 km" },
    { name: "Mountain Rescue", number: "+1-555-0188", type: "Rescue", distance: "5.3 km" },
  ];

  const handleSOSActivation = () => {
    setSosActive(true);
    // Simulate SOS activation
    setTimeout(() => {
      setSosActive(false);
    }, 10000);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Emergency SOS System
          </h1>
          <p className="text-muted-foreground text-lg">
            Instant emergency response with location sharing
          </p>
        </div>

        {sosActive && (
          <Alert className="mb-8 border-emergency bg-emergency/10">
            <AlertTriangle className="h-4 w-4 text-emergency" />
            <AlertDescription className="text-emergency font-semibold">
              SOS ACTIVATED - Emergency services have been notified with your location and details.
              Help is on the way. Stay calm and remain in your current location if safe to do so.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SOS Activation Panel */}
          <Card className="border-2 border-emergency/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-emergency mb-4">
                Emergency Activation
              </CardTitle>
              <CardDescription className="text-base">
                Press and hold the SOS button for 3 seconds to activate emergency response
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main SOS Button */}
              <div className="flex justify-center">
                <Button
                  variant="emergency"
                  size="lg"
                  className="w-32 h-32 rounded-full text-2xl font-bold shadow-emergency hover:scale-105 transition-all"
                  onClick={handleSOSActivation}
                  disabled={sosActive}
                >
                  {sosActive ? (
                    <div className="flex flex-col items-center">
                      <CheckCircle className="w-8 h-8 mb-2" />
                      <span className="text-sm">ACTIVE</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <Phone className="w-8 h-8 mb-2" />
                      <span className="text-sm">SOS</span>
                    </div>
                  )}
                </Button>
              </div>

              {/* Emergency Type Selection */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center">Select Emergency Type:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {emergencyTypes.map((type) => (
                    <Button
                      key={type.id}
                      variant={emergencyType === type.id ? (type.color as "emergency" | "warning" | "safe") : "outline"}
                      onClick={() => setEmergencyType(type.id)}
                      className="h-16 flex flex-col gap-1"
                    >
                      <type.icon className="w-5 h-5" />
                      <span className="text-xs">{type.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Current Location Display */}
              <Card className="bg-accent/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Current Location</span>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>GPS: 40.7128° N, 74.0060° W</div>
                    <div>Address: Central Park, New York, NY</div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-safe" />
                      <span className="text-safe">Location verified</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Emergency Contacts & Information */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <User className="w-4 h-4 mr-2" />
                  Share Location with Family
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Contact Tourist Police
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="w-4 h-4 mr-2" />
                  Find Nearest Safe Zone
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>
                  Nearest emergency services sorted by distance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{contact.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {contact.type}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">{contact.number}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {contact.distance}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="bg-safe/5 border-safe/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-safe">
                  <Shield className="w-5 h-5" />
                  Personal Safety Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Digital ID:</span>
                  <span className="font-mono">ST-2024-001247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Blood Type:</span>
                  <span>O+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Allergies:</span>
                  <span>None</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Emergency Contact:</span>
                  <span>+1-555-0123</span>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-3 border-t">
                  <CheckCircle className="w-4 h-4 text-safe" />
                  <span className="text-safe text-xs">Verified Blockchain ID</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Status Bar */}
        <Card className="mt-8 bg-primary/5 border-primary/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-safe animate-pulse" />
                  <span className="text-sm font-medium">System Online</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Last sync: Just now</span>
                </div>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Response Ready
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SOSInterface;