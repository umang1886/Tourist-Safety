import { useState, useRef, useEffect } from "react";
import { Camera, Brain, AlertTriangle, Shield, Eye, Zap, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const AIThreatDetection = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [threats, setThreats] = useState<any[]>([]);
  const [crowdDensity, setCrowdDensity] = useState(65);
  const [riskLevel, setRiskLevel] = useState<"low" | "medium" | "high">("medium");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 },
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        toast({
          title: "Camera Activated",
          description: "AI threat detection is now monitoring your surroundings",
        });
      }
    } catch (error) {
      toast({
        title: "Camera Access Denied",
        description: "Please allow camera access for threat detection",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setCameraActive(false);
      setIsAnalyzing(false);
    }
  };

  const simulateAIAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockThreats = [
        {
          id: 1,
          type: "Crowd Density Alert",
          severity: "medium",
          confidence: 87,
          location: "Festival Area",
          description: "High crowd density detected - recommend alternative route"
        },
        {
          id: 2,
          type: "Weather Risk",
          severity: "low",
          confidence: 72,
          location: "Outdoor Plaza",
          description: "Possible rain in 30 minutes - seek covered area"
        }
      ];
      
      setThreats(mockThreats);
      setCrowdDensity(Math.floor(Math.random() * 40) + 60);
      setRiskLevel(crowdDensity > 80 ? "high" : crowdDensity > 60 ? "medium" : "low");
      setIsAnalyzing(false);
    }, 3000);
  };

  const aiFeatures = [
    {
      icon: <Eye className="w-6 h-6 text-primary" />,
      title: "Object Detection",
      description: "Real-time identification of potential threats and hazards",
      status: "Active",
      confidence: 94
    },
    {
      icon: <Brain className="w-6 h-6 text-safe" />,
      title: "Crowd Analysis",
      description: "Density monitoring and flow prediction",
      status: "Monitoring",
      confidence: 87
    },
    {
      icon: <Activity className="w-6 h-6 text-warning" />,
      title: "Anomaly Detection",
      description: "Unusual behavior and activity patterns",
      status: "Learning",
      confidence: 78
    },
    {
      icon: <Zap className="w-6 h-6 text-emergency" />,
      title: "Predictive Alerts",
      description: "Early warning system for potential risks",
      status: "Ready",
      confidence: 91
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          AI Threat Detection System
        </h2>
        <p className="text-muted-foreground text-lg">
          Advanced computer vision and machine learning for real-time safety monitoring
        </p>
      </div>

      {/* Risk Level Alert */}
      <Alert className={`border-2 ${
        riskLevel === "high" ? "border-emergency bg-emergency/10" :
        riskLevel === "medium" ? "border-warning bg-warning/10" :
        "border-safe bg-safe/10"
      }`}>
        <AlertTriangle className={`h-4 w-4 ${
          riskLevel === "high" ? "text-emergency" :
          riskLevel === "medium" ? "text-warning" :
          "text-safe"
        }`} />
        <AlertDescription className={`font-semibold ${
          riskLevel === "high" ? "text-emergency" :
          riskLevel === "medium" ? "text-warning" :
          "text-safe"
        }`}>
          Current Risk Level: {riskLevel.toUpperCase()} - Crowd Density: {crowdDensity}%
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Camera Feed */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Live Threat Detection
            </CardTitle>
            <CardDescription>
              Real-time AI analysis of your surroundings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-64 bg-muted rounded-lg object-cover"
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-64"
                style={{ display: 'none' }}
              />
              {!cameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Camera not active</p>
                  </div>
                </div>
              )}
              {isAnalyzing && (
                <div className="absolute inset-0 bg-primary/20 rounded-lg flex items-center justify-center">
                  <div className="bg-background/90 rounded-lg p-4 text-center">
                    <Brain className="w-8 h-8 text-primary mx-auto mb-2 animate-pulse" />
                    <p className="text-sm font-semibold">AI Analyzing...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {!cameraActive ? (
                <Button onClick={startCamera} className="flex-1">
                  <Camera className="w-4 h-4 mr-2" />
                  Start Detection
                </Button>
              ) : (
                <>
                  <Button 
                    onClick={simulateAIAnalysis}
                    disabled={isAnalyzing}
                    className="flex-1"
                  >
                    <Brain className="w-4 h-4 mr-2" />
                    {isAnalyzing ? "Analyzing..." : "Analyze Scene"}
                  </Button>
                  <Button variant="outline" onClick={stopCamera}>
                    Stop
                  </Button>
                </>
              )}
            </div>

            {/* Crowd Density Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Crowd Density</span>
                <span className={`font-semibold ${
                  crowdDensity > 80 ? "text-emergency" :
                  crowdDensity > 60 ? "text-warning" :
                  "text-safe"
                }`}>
                  {crowdDensity}%
                </span>
              </div>
              <Progress 
                value={crowdDensity} 
                className={`h-3 ${
                  crowdDensity > 80 ? "[&>div]:bg-emergency" :
                  crowdDensity > 60 ? "[&>div]:bg-warning" :
                  "[&>div]:bg-safe"
                }`}
              />
            </div>
          </CardContent>
        </Card>

        {/* AI Features Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              AI Systems Status
            </CardTitle>
            <CardDescription>
              Machine learning models and their performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiFeatures.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="font-medium">{feature.title}</div>
                    <div className="text-sm text-muted-foreground">{feature.description}</div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={
                    feature.status === "Active" ? "default" :
                    feature.status === "Monitoring" ? "secondary" :
                    feature.status === "Learning" ? "outline" : "secondary"
                  }>
                    {feature.status}
                  </Badge>
                  <div className="text-xs text-muted-foreground mt-1">
                    {feature.confidence}% confidence
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Threats */}
      {threats.length > 0 && (
        <Card className="border-warning/30 bg-warning/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <AlertTriangle className="w-5 h-5" />
              Active Threat Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {threats.map((threat) => (
              <div key={threat.id} className="flex items-center justify-between p-4 bg-background border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={threat.severity === "high" ? "destructive" : "outline"}>
                      {threat.severity}
                    </Badge>
                    <span className="font-medium">{threat.type}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{threat.description}</p>
                  <p className="text-xs text-muted-foreground">
                    Location: {threat.location} • Confidence: {threat.confidence}%
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AIThreatDetection;