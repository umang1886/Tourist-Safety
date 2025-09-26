import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import SOSInterface from "@/components/SOSInterface";
import AIThreatDetection from "@/components/AIThreatDetection";
import VoiceAssistant from "@/components/VoiceAssistant";
import BlockchainVerification from "@/components/BlockchainVerification";
import 'leaflet/dist/leaflet.css';


const Index = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "dashboard" | "sos" | "ai-detection" | "voice-assistant" | "blockchain">("overview");

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === "overview" && (
        <div className="space-y-0">
          <Hero />
          <Features />
        </div>
      )}
      
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "sos" && <SOSInterface />}
      {activeTab === "ai-detection" && <AIThreatDetection />}
      {activeTab === "voice-assistant" && <VoiceAssistant />}
      {activeTab === "blockchain" && <BlockchainVerification />}
    </div>
  );
};



export default Index;