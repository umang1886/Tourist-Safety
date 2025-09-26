import { Shield, MapPin, Brain, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid-white/10 bg-[size:40px_40px]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-6 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
            <Shield className="w-4 h-4 mr-2" />
            Advanced AI Safety Technology
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Smart Tourist Safety
            <span className="block bg-gradient-to-r from-primary-glow to-emergency-glow bg-clip-text text-transparent">
              Monitoring System
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Revolutionizing tourist safety with AI-powered monitoring, blockchain-secured digital IDs, 
            intelligent geo-fencing, and instant emergency response systems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6 shadow-glow">
              <Smartphone className="w-5 h-5 mr-2" />
              Launch Mobile App
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <MapPin className="w-5 h-5 mr-2" />
              View Safety Dashboard
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="text-3xl font-bold text-primary-foreground mb-2">24/7</div>
              <div className="text-primary-foreground/70 text-sm">Real-time Monitoring</div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="text-3xl font-bold text-primary-foreground mb-2">AI</div>
              <div className="text-primary-foreground/70 text-sm">Risk Prediction</div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="text-3xl font-bold text-primary-foreground mb-2">⚡</div>
              <div className="text-primary-foreground/70 text-sm">Instant SOS</div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="text-3xl font-bold text-primary-foreground mb-2">🔒</div>
              <div className="text-primary-foreground/70 text-sm">Blockchain Security</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-safe/20 rounded-full flex items-center justify-center">
          <Shield className="w-8 h-8 text-safe" />
        </div>
      </div>
      <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-20 h-20 bg-warning/20 rounded-full flex items-center justify-center">
          <Brain className="w-10 h-10 text-warning" />
        </div>
      </div>
    </section>
  );
};

export default Hero;