import { useState, useEffect } from "react";
import { Shield, QrCode, Check, X, Fingerprint, Key, Globe, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const BlockchainVerification = () => {
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "verified" | "failed">("pending");
  const [isGenerating, setIsGenerating] = useState(false);
  const [digitalId, setDigitalId] = useState<string | null>(null);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const { toast } = useToast();

  const [userProfile] = useState({
    name: "John Smith",
    nationality: "United States",
    passport: "US123456789",
    emergencyContact: "+1-555-0123",
    medicalInfo: "Type O+ Blood, No Allergies",
    travelInsurance: "Policy #TI-2024-001247"
  });

  const blockchainFeatures = [
    {
      icon: <Shield className="w-6 h-6 text-safe" />,
      title: "Tamper-Proof Identity",
      description: "Immutable digital identity stored on blockchain",
      status: "Active",
      security: "256-bit encryption"
    },
    {
      icon: <Fingerprint className="w-6 h-6 text-primary" />,
      title: "Biometric Verification",
      description: "Multi-factor authentication with biometric data",
      status: "Verified",
      security: "Secure enclave"
    },
    {
      icon: <Key className="w-6 h-6 text-warning" />,
      title: "Private Key Management",
      description: "Decentralized key storage with recovery options",
      status: "Protected",
      security: "Hardware security"
    },
    {
      icon: <Globe className="w-6 h-6 text-emergency" />,
      title: "Cross-Border Recognition",
      description: "International identity verification network",
      status: "Global",
      security: "ISO 27001"
    }
  ];

  const generateDigitalId = async () => {
    setIsGenerating(true);
    setVerificationProgress(0);
    
    // Simulate blockchain ID generation process
    const steps = [
      { message: "Initializing blockchain connection...", progress: 20 },
      { message: "Generating cryptographic keys...", progress: 40 },
      { message: "Creating digital identity hash...", progress: 60 },
      { message: "Recording on blockchain...", progress: 80 },
      { message: "Finalizing verification...", progress: 100 }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVerificationProgress(step.progress);
      toast({
        title: "Processing",
        description: step.message,
      });
    }

    // Generate mock digital ID
    const mockId = `ST-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`.toUpperCase();
    setDigitalId(mockId);
    setVerificationStatus("verified");
    setIsGenerating(false);
    
    toast({
      title: "Digital ID Generated",
      description: "Your blockchain-verified digital identity is ready",
    });
  };

  const verifyIdentity = () => {
    // Simulate identity verification
    setTimeout(() => {
      setVerificationStatus("verified");
      toast({
        title: "Identity Verified",
        description: "Your digital identity has been successfully verified on the blockchain",
      });
    }, 2000);
  };

  const blockchainStats = {
    totalVerifications: "1,247,892",
    activeIds: "89,432",
    securityScore: 99.8,
    networkUptime: "99.99%"
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Blockchain Digital Identity
        </h2>
        <p className="text-muted-foreground text-lg">
          Secure, verifiable, and tamper-proof digital identity for global recognition
        </p>
      </div>

      {/* Verification Status */}
      <Alert className={`border-2 ${
        verificationStatus === "verified" ? "border-safe bg-safe/10" :
        verificationStatus === "failed" ? "border-emergency bg-emergency/10" :
        "border-warning bg-warning/10"
      }`}>
        <Shield className={`h-4 w-4 ${
          verificationStatus === "verified" ? "text-safe" :
          verificationStatus === "failed" ? "text-emergency" :
          "text-warning"
        }`} />
        <AlertDescription className={`font-semibold ${
          verificationStatus === "verified" ? "text-safe" :
          verificationStatus === "failed" ? "text-emergency" :
          "text-warning"
        }`}>
          Identity Status: {
            verificationStatus === "verified" ? "VERIFIED ✓" :
            verificationStatus === "failed" ? "VERIFICATION FAILED ✗" :
            "PENDING VERIFICATION"
          }
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Digital Identity Card */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-primary" />
              Digital Identity Wallet
            </CardTitle>
            <CardDescription>
              Your blockchain-secured digital identity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* ID Card Visual */}
            <div className="bg-gradient-primary p-6 rounded-lg text-primary-foreground">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{userProfile.name}</h3>
                  <p className="text-primary-foreground/80">{userProfile.nationality}</p>
                </div>
                <div className="w-16 h-16 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <QrCode className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-primary-foreground/70">Digital ID:</span>
                  <span className="font-mono">{digitalId || "Not Generated"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-foreground/70">Passport:</span>
                  <span>{userProfile.passport}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-foreground/70">Status:</span>
                  <Badge variant={verificationStatus === "verified" ? "secondary" : "outline"}>
                    {verificationStatus}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Generation/Verification Controls */}
            {!digitalId ? (
              <div className="space-y-4">
                <Button 
                  onClick={generateDigitalId} 
                  disabled={isGenerating}
                  className="w-full h-12"
                >
                  {isGenerating ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Generating Digital ID...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Generate Blockchain ID
                    </>
                  )}
                </Button>
                
                {isGenerating && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{verificationProgress}%</span>
                    </div>
                    <Progress value={verificationProgress} className="h-2" />
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {verificationStatus === "pending" && (
                  <Button onClick={verifyIdentity} className="w-full">
                    <Check className="w-4 h-4 mr-2" />
                    Verify Identity
                  </Button>
                )}
                
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm">
                    <QrCode className="w-4 h-4 mr-2" />
                    Show QR
                  </Button>
                  <Button variant="outline" size="sm">
                    <Key className="w-4 h-4 mr-2" />
                    Export Key
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Security Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Security Features
            </CardTitle>
            <CardDescription>
              Advanced cryptographic protection and verification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {blockchainFeatures.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="font-medium">{feature.title}</div>
                    <div className="text-sm text-muted-foreground">{feature.description}</div>
                    <div className="text-xs text-muted-foreground mt-1">{feature.security}</div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {feature.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Personal Information */}
      <Card className="bg-accent/30 border-accent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Fingerprint className="w-5 h-5 text-primary" />
            Protected Personal Information
          </CardTitle>
          <CardDescription>
            Encrypted data stored on blockchain with zero-knowledge proofs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Full Name:</span>
                <span className="font-medium">{userProfile.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Nationality:</span>
                <span className="font-medium">{userProfile.nationality}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Emergency Contact:</span>
                <span className="font-medium">{userProfile.emergencyContact}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Medical Info:</span>
                <span className="font-medium text-sm">{userProfile.medicalInfo}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Travel Insurance:</span>
                <span className="font-medium text-sm">{userProfile.travelInsurance}</span>
              </div>
              <div className="flex items-center gap-2 py-2">
                <Check className="w-4 h-4 text-safe" />
                <span className="text-safe text-sm font-medium">End-to-end encrypted</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Network Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            Network Statistics
          </CardTitle>
          <CardDescription>
            Global blockchain identity network performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-accent/30 rounded-lg">
              <div className="text-2xl font-bold text-primary mb-1">
                {blockchainStats.totalVerifications}
              </div>
              <div className="text-sm text-muted-foreground">Total Verifications</div>
            </div>
            <div className="text-center p-4 bg-accent/30 rounded-lg">
              <div className="text-2xl font-bold text-safe mb-1">
                {blockchainStats.activeIds}
              </div>
              <div className="text-sm text-muted-foreground">Active Digital IDs</div>
            </div>
            <div className="text-center p-4 bg-accent/30 rounded-lg">
              <div className="text-2xl font-bold text-warning mb-1">
                {blockchainStats.securityScore}%
              </div>
              <div className="text-sm text-muted-foreground">Security Score</div>
            </div>
            <div className="text-center p-4 bg-accent/30 rounded-lg">
              <div className="text-2xl font-bold text-emergency mb-1">
                {blockchainStats.networkUptime}
              </div>
              <div className="text-sm text-muted-foreground">Network Uptime</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BlockchainVerification;