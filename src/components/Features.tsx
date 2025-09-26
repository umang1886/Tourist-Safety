import { Shield, MapPin, Brain, Phone, Users, Eye, QrCode, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Features = () => {
  const features = [
    {
      icon: <QrCode className="w-8 h-8 text-primary" />,
      title: "Blockchain Digital ID",
      description: "Secure, decentralized digital identity wallet with QR verification for fraud prevention and authentic registration.",
      color: "primary",
      benefits: ["Identity Fraud Prevention", "Secure Data Storage", "Instant Verification"]
    },
    {
      icon: <MapPin className="w-8 h-8 text-safe" />,
      title: "Geo-Fencing Safety",
      description: "Real-time location tracking with smart alerts when entering restricted or dangerous zones.",
      color: "safe",
      benefits: ["Safe Zone Mapping", "Instant Alerts", "Location History"]
    },
    {
      icon: <Brain className="w-8 h-8 text-warning" />,
      title: "AI Risk Prediction",
      description: "Advanced AI analyzes crowd density, accident-prone areas, and weather conditions for proactive safety measures.",
      color: "warning",
      benefits: ["Crowd Monitoring", "Weather Alerts", "Predictive Analytics"]
    },
    {
      icon: <Phone className="w-8 h-8 text-emergency" />,
      title: "SOS Emergency Response",
      description: "One-tap emergency button instantly sends location, ID, and medical info to nearest authorities and medical services.",
      color: "emergency",
      benefits: ["Instant Response", "Medical Info Sharing", "Authority Alerts"]
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Tourist Monitoring",
      description: "Comprehensive dashboard for authorities to monitor tourist activities, incidents, and safety metrics in real-time.",
      color: "primary",
      benefits: ["Live Tracking", "Incident Reports", "Safety Analytics"]
    },
    {
      icon: <Eye className="w-8 h-8 text-safe" />,
      title: "CCTV Integration",
      description: "AI-powered analysis of surveillance feeds for crowd detection, anomaly identification, and automated alerts.",
      color: "safe",
      benefits: ["Automated Surveillance", "Anomaly Detection", "Crowd Analysis"]
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            <Shield className="w-4 h-4 mr-2" />
            Core Features
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Advanced Safety Technology
          </h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive tourist safety solution combining cutting-edge AI, blockchain security, 
            and real-time monitoring for complete peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-primary transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-${feature.color}/10 group-hover:bg-${feature.color}/20 transition-colors`}>
                    {feature.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.color === "emergency" ? "Critical" : 
                     feature.color === "warning" ? "Advanced" : "Core"}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-6 leading-relaxed">
                  {feature.description}
                </CardDescription>
                <div className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className={`w-2 h-2 rounded-full bg-${feature.color} mr-3 flex-shrink-0`} />
                      {benefit}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-primary/5 to-safe/5 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Integration Ecosystem
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our system seamlessly integrates with existing infrastructure for comprehensive coverage.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-lg p-4 border">
                  <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                  <div className="text-sm text-muted-foreground">System Uptime</div>
                </div>
                <div className="bg-background rounded-lg p-4 border">
                  <div className="text-2xl font-bold text-safe mb-1">&lt;30s</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-background rounded-lg p-4 border">
                <MapPin className="w-6 h-6 text-primary" />
                <div>
                  <div className="font-semibold">Google Maps & Mapbox</div>
                  <div className="text-sm text-muted-foreground">Advanced mapping integration</div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-background rounded-lg p-4 border">
                <Shield className="w-6 h-6 text-safe" />
                <div>
                  <div className="font-semibold">Blockchain Networks</div>
                  <div className="text-sm text-muted-foreground">Ethereum, Polygon compatibility</div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-background rounded-lg p-4 border">
                <Brain className="w-6 h-6 text-warning" />
                <div>
                  <div className="font-semibold">AI/ML Platforms</div>
                  <div className="text-sm text-muted-foreground">OpenCV, TensorFlow integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;