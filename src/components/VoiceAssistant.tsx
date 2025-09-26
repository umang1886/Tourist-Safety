import { useState, useEffect } from "react";
import { Mic, MicOff, Volume2, VolumeX, Brain, MessageSquare, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Array<{
    type: "user" | "assistant";
    message: string;
    timestamp: Date;
  }>>([
    {
      type: "assistant",
      message: "Hello! I'm your AI safety assistant. I can help you with emergency situations, provide safety information, and guide you through our safety features. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const { toast } = useToast();

  const safetyCommands = [
    { command: "Emergency help", description: "Activate SOS and emergency services" },
    { command: "Find safe zone", description: "Locate nearest safe area" },
    { command: "Check weather", description: "Get current weather and safety alerts" },
    { command: "Crowd status", description: "Check crowd density in your area" },
    { command: "Report incident", description: "Report a safety concern or incident" },
    { command: "Contact family", description: "Share location with emergency contacts" }
  ];

  const handleStartListening = () => {
    if (!apiKey) {
      toast({
        title: "API Key Required",
        description: "Please enter your ElevenLabs API key to use voice assistant",
        variant: "destructive",
      });
      return;
    }

    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      const userMessage = "What should I do if I'm lost in a crowded area?";
      setConversationHistory(prev => [...prev, {
        type: "user",
        message: userMessage,
        timestamp: new Date()
      }]);
      
      setIsListening(false);
      handleAssistantResponse(userMessage);
    }, 3000);
  };

  const handleAssistantResponse = (userMessage: string) => {
    setIsSpeaking(true);
    
    // Simulate AI response based on user input
    setTimeout(() => {
      let response = "";
      if (userMessage.toLowerCase().includes("lost") || userMessage.toLowerCase().includes("crowded")) {
        response = "If you're lost in a crowded area, first stay calm. Open your SafeTourist app and use the 'Find Safe Zone' feature to locate the nearest designated safe area. Share your location with family members through the app, and if you feel unsafe, don't hesitate to use the SOS button. I can also guide you to less crowded alternative routes.";
      } else if (userMessage.toLowerCase().includes("emergency")) {
        response = "For emergencies, immediately press the SOS button in your app. Your location and personal details will be sent to local authorities. If you're unable to speak, the app can automatically share your medical information and emergency contacts. Stay where you are unless it's unsafe to do so.";
      } else {
        response = "I'm here to help with your safety concerns. You can ask me about emergency procedures, safe zones, weather alerts, or any safety-related questions. I can also help you navigate our safety features or contact emergency services if needed.";
      }
      
      setConversationHistory(prev => [...prev, {
        type: "assistant",
        message: response,
        timestamp: new Date()
      }]);
      
      setIsSpeaking(false);
    }, 2000);
  };

  const connectToElevenLabs = () => {
    if (!apiKey) {
      toast({
        title: "API Key Required",
        description: "Please enter your ElevenLabs API key",
        variant: "destructive",
      });
      return;
    }
    
    // Simulate connection
    setIsConnected(true);
    toast({
      title: "Connected Successfully",
      description: "Voice assistant is now active and ready to help",
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          AI Voice Safety Assistant
        </h2>
        <p className="text-muted-foreground text-lg">
          Hands-free emergency assistance and safety guidance
        </p>
      </div>

      {/* API Key Setup */}
      {!isConnected && (
        <Alert className="border-primary/30 bg-primary/5">
          <Settings className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary">
            To enable voice assistant features, please enter your ElevenLabs API key below. 
            You can get one from <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer" className="underline">elevenlabs.io</a>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Voice Controls */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary" />
              Voice Interface
            </CardTitle>
            <CardDescription>
              Hands-free safety assistance and emergency help
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isConnected && (
              <div className="space-y-3">
                <Label htmlFor="api-key">ElevenLabs API Key</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter your ElevenLabs API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <Button onClick={connectToElevenLabs} className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Connect Voice Assistant
                </Button>
              </div>
            )}

            {isConnected && (
              <div className="space-y-4">
                {/* Voice Status */}
                <div className="flex items-center justify-center gap-4 p-6 bg-accent/30 rounded-lg">
                  <div className="text-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${
                      isListening ? "bg-emergency animate-pulse" :
                      isSpeaking ? "bg-safe animate-pulse" :
                      "bg-primary"
                    }`}>
                      {isListening ? (
                        <Mic className="w-8 h-8 text-white" />
                      ) : isSpeaking ? (
                        <Volume2 className="w-8 h-8 text-white" />
                      ) : (
                        <Brain className="w-8 h-8 text-white" />
                      )}
                    </div>
                    <p className="text-sm font-semibold">
                      {isListening ? "Listening..." :
                       isSpeaking ? "Speaking..." :
                       "Ready to help"}
                    </p>
                  </div>
                </div>

                {/* Voice Controls */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant={isListening ? "emergency" : "default"}
                    onClick={handleStartListening}
                    disabled={isSpeaking}
                    className="h-16"
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-5 h-5 mr-2" />
                        Stop Listening
                      </>
                    ) : (
                      <>
                        <Mic className="w-5 h-5 mr-2" />
                        Start Listening
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    variant="outline"
                    disabled={!isSpeaking}
                    className="h-16"
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-5 h-5 mr-2" />
                        Mute
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-5 h-5 mr-2" />
                        Volume
                      </>
                    )}
                  </Button>
                </div>

                {/* Connection Status */}
                <div className="flex items-center justify-between p-3 bg-safe/10 border border-safe/30 rounded-lg">
                  <span className="text-sm font-medium">Voice Assistant Status</span>
                  <Badge variant="secondary" className="bg-safe/20 text-safe">
                    Connected
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Conversation History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Conversation History
            </CardTitle>
            <CardDescription>
              Recent interactions with your AI safety assistant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {conversationHistory.map((entry, index) => (
                <div key={index} className={`flex ${entry.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${
                    entry.type === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-accent text-accent-foreground"
                  }`}>
                    <p className="text-sm">{entry.message}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {entry.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Voice Commands */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Voice Commands
          </CardTitle>
          <CardDescription>
            Say these phrases to quickly access safety features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {safetyCommands.map((cmd, index) => (
              <div key={index} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="font-medium text-primary mb-1">"{cmd.command}"</div>
                <div className="text-sm text-muted-foreground">{cmd.description}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoiceAssistant;