import { Shield, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  activeTab: "overview" | "dashboard" | "sos" | "ai-detection" | "voice-assistant" | "blockchain";
  setActiveTab: (tab: "overview" | "dashboard" | "sos" | "ai-detection" | "voice-assistant" | "blockchain") => void;
}

const Header = ({ activeTab, setActiveTab }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-primary rounded-lg">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">SafeTourist</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Safety System</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-4">
          <Button 
            variant={activeTab === "overview" ? "default" : "ghost"}
            onClick={() => setActiveTab("overview")}
            className="text-sm"
          >
            Overview
          </Button>
          <Button 
            variant={activeTab === "dashboard" ? "default" : "ghost"}
            onClick={() => setActiveTab("dashboard")}
            className="text-sm"
          >
            Dashboard
          </Button>
          <Button 
            variant={activeTab === "ai-detection" ? "default" : "ghost"}
            onClick={() => setActiveTab("ai-detection")}
            className="text-sm"
          >
            AI Detection
          </Button>
          <Button 
            variant={activeTab === "voice-assistant" ? "default" : "ghost"}
            onClick={() => setActiveTab("voice-assistant")}
            className="text-sm"
          >
            Voice AI
          </Button>
          <Button 
            variant={activeTab === "blockchain" ? "default" : "ghost"}
            onClick={() => setActiveTab("blockchain")}
            className="text-sm"
          >
            Blockchain ID
          </Button>
          <Button 
            variant={activeTab === "sos" ? "emergency" : "ghost"}
            onClick={() => setActiveTab("sos")}
            className="text-sm"
          >
            Emergency SOS
          </Button>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            Tourist Login
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;