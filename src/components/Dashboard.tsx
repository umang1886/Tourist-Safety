import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import {
  MapPin,
  Users,
  AlertTriangle,
  Shield,
  CheckCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ✅ React Leaflet imports
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

// --- Fix Leaflet default icon issue in Vite ---
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// --- Component to recenter map when position changes ---
const RecenterMap = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
};

const Dashboard = () => {
  const [points, setPoints] = useState<any[]>([]);
  const [currentPosition, setCurrentPosition] = useState<[number, number] | null>(null);

  const defaultPosition: [number, number] = [26.2, 91.7]; // fallback NE India

  // 🔴 Fetch tourist data from Flask backend
  useEffect(() => {
    const fetchPoints = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/heatmap");
        const data = await res.json();
        setPoints(data.points || []);
      } catch (err) {
        console.error("Error fetching tourist data:", err);
      }
    };

    fetchPoints();
    const interval = setInterval(fetchPoints, 5000);
    return () => clearInterval(interval);
  }, []);

  // 🔴 Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentPosition([position.coords.latitude, position.coords.longitude]);
        },
        (err) => {
          console.error("Error getting user location:", err);
          setCurrentPosition(defaultPosition);
        }
      );
    } else {
      setCurrentPosition(defaultPosition);
    }
  }, []);

  const safetyMetrics = [
    { label: "Active Tourists", value: "1,247", change: "+12%", icon: Users, color: "primary" },
    { label: "Safe Zones", value: "89", change: "+5%", icon: CheckCircle, color: "safe" },
    { label: "Active Alerts", value: "3", change: "-8%", icon: AlertTriangle, color: "warning" },
    { label: "Emergency Responses", value: "0", change: "0%", icon: Shield, color: "safe" },
  ];

  const touristActivities = [
    { id: "T001", name: "John Smith", location: "Safe Zone A", status: "Active", lastUpdate: "1 min ago", riskLevel: "Low" },
    { id: "T047", name: "Maria Garcia", location: "Mountain Trail", status: "Warning", lastUpdate: "3 min ago", riskLevel: "Medium" },
    { id: "T123", name: "David Chen", location: "Heritage Site", status: "Active", lastUpdate: "5 min ago", riskLevel: "Low" },
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Safety Command Center
          </h1>
          <p className="text-muted-foreground text-lg">
            Real-time monitoring and incident response dashboard
          </p>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {safetyMetrics.map((metric, index) => (
            <Card key={index} className="border-2 hover:border-primary/20 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.label}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-${metric.color}/10`}>
                  <metric.icon className={`h-4 w-4 text-${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
                <p className={`text-xs ${
                  metric.change.startsWith("+") ? "text-safe" :
                  metric.change.startsWith("-") ? "text-warning" : "text-muted-foreground"
                }`}>
                  {metric.change} from last week
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="live">Live Monitoring</TabsTrigger>
            <TabsTrigger value="incidents">Incidents</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="zones">Zone Management</TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Real-time Tourist Map
                  </CardTitle>
                  <CardDescription>
                    Live location tracking with safety zone visualization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {currentPosition && (
                    <MapContainer
                      center={currentPosition}
                      zoom={13}
                      style={{ height: "400px", width: "100%", borderRadius: "12px" }}
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                      <RecenterMap lat={currentPosition[0]} lng={currentPosition[1]} />

                      {/* User marker */}
                      <Marker position={currentPosition}>
                        <Popup>You are here</Popup>
                      </Marker>

                      {/* Tourist markers */}
                      {points.map((p, i) => (
                        <Marker
                          key={i}
                          position={[p.location.coordinates[1], p.location.coordinates[0]]}
                        >
                          <Popup>
                            <b>{p.name}</b> <br />
                            Tourist ID: {p.tourist_id}
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  )}

                  {/* Legend */}
                  <div className="flex gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-safe" />
                      <span className="text-sm">Safe Zones</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-warning" />
                      <span className="text-sm">Warning Areas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emergency" />
                      <span className="text-sm">Restricted Zones</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Active Tourists */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Active Tourists
                  </CardTitle>
                  <CardDescription>
                    Current tourist activities and status
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {touristActivities.map((tourist) => (
                    <div key={tourist.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{tourist.name}</span>
                          <Badge variant={tourist.status === "Active" ? "secondary" : "outline"} className="text-xs">
                            {tourist.status}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">{tourist.location}</div>
                        <div className="text-xs text-muted-foreground">{tourist.lastUpdate}</div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        tourist.riskLevel === "Low" ? "bg-safe" :
                        tourist.riskLevel === "Medium" ? "bg-warning" :
                        "bg-emergency"
                      }`} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
