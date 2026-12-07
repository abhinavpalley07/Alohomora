import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, QrCode, Edit, Trash2, Car, Bell, Calendar, User, CheckCircle2, AlertTriangle, Clock, MapPin, Eye, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";

const vehicles = [
  { number: "MH 12 AB 1234", status: "Active" },
  { number: "MH 14 CD 5678", status: "Active" },
];

const alerts = [
  { id: 1, type: "Blocking", vehicle: "MH 12 AB 1234", location: "Mall Parking - B2", time: "5 min ago", status: "Active", urgent: true },
  { id: 2, type: "Wrongly Parked", vehicle: "MH 14 CD 5678", location: "Central Plaza", time: "2 hours ago", status: "Resolved", urgent: false },
  { id: 3, type: "Blocking", vehicle: "MH 12 AB 1234", location: "Tech Park", time: "Yesterday", status: "Resolved", urgent: false },
];

const bookings = [
  { id: "#PKG2024001", location: "City Mall Parking", slot: "B2-047", time: "10:30 AM - 12:30 PM", status: "Active" },
  { id: "#PKG2024002", location: "Central Plaza", slot: "A1-012", time: "2:00 PM - 4:00 PM", status: "Completed" },
];

const OwnerDashboard = () => {
  const [alertFilter, setAlertFilter] = useState("All");
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center h-14 px-4">
          <Button variant="ghost" size="icon" asChild><Link to="/"><ArrowLeft className="h-5 w-5" /></Link></Button>
          <h1 className="flex-1 text-center font-semibold">My Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={logout}><LogOut className="h-4 w-4" /></Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <Tabs defaultValue="vehicles">
          <TabsList className="w-full grid grid-cols-4 mb-6">
            <TabsTrigger value="vehicles" className="gap-1"><Car className="h-4 w-4" /> <span className="hidden sm:inline">Vehicles</span></TabsTrigger>
            <TabsTrigger value="alerts" className="gap-1"><Bell className="h-4 w-4" /> <span className="hidden sm:inline">Alerts</span></TabsTrigger>
            <TabsTrigger value="bookings" className="gap-1"><Calendar className="h-4 w-4" /> <span className="hidden sm:inline">Bookings</span></TabsTrigger>
            <TabsTrigger value="profile" className="gap-1"><User className="h-4 w-4" /> <span className="hidden sm:inline">Profile</span></TabsTrigger>
          </TabsList>

          <TabsContent value="vehicles" className="space-y-4">
            {vehicles.map((v) => (
              <div key={v.number} className="bg-card rounded-lg p-4 card-shadow flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <QrCode className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-mono font-semibold tracking-wider">{v.number}</p>
                  <Badge className="bg-success/10 text-success border-0 text-xs mt-1">✓ {v.status}</Badge>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline"><Plus className="mr-2 h-4 w-4" /> Add Vehicle</Button>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <div className="flex gap-2">
              {["All", "Active", "Resolved"].map((f) => (
                <button
                  key={f}
                  onClick={() => setAlertFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${alertFilter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            {alerts
              .filter((a) => alertFilter === "All" || a.status === alertFilter)
              .map((alert) => (
                <div key={alert.id} className={`bg-card rounded-lg p-4 card-shadow ${alert.urgent ? "border-l-4 border-destructive" : ""}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`h-5 w-5 ${alert.urgent ? "text-destructive" : "text-warning"}`} />
                      <span className="font-medium">{alert.type}</span>
                    </div>
                    <Badge variant={alert.status === "Active" ? "destructive" : "secondary"} className="text-xs">
                      {alert.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p className="flex items-center gap-1"><Car className="h-3 w-3" /> {alert.vehicle}</p>
                    <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {alert.location}</p>
                    <p className="flex items-center gap-1"><Clock className="h-3 w-3" /> {alert.time}</p>
                  </div>
                  {alert.urgent && (
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" className="flex-1">🏃 On my way</Button>
                      <Button size="sm" variant="outline" className="flex-1">⏱ 5 minutes</Button>
                    </div>
                  )}
                </div>
              ))}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-card rounded-lg p-4 card-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-semibold text-sm">{b.id}</span>
                  <Badge className={b.status === "Active" ? "bg-success/10 text-success border-0" : "bg-muted text-muted-foreground border-0"} >{b.status}</Badge>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {b.location} • Slot {b.slot}</p>
                  <p className="flex items-center gap-1"><Clock className="h-3 w-3" /> {b.time}</p>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="profile">
            <div className="bg-card rounded-lg p-6 card-shadow text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{user?.name || "Demo User"}</h3>
              <p className="text-sm text-muted-foreground mb-4">{user?.email || "demo@smartpark.com"}</p>
              <Badge className="bg-primary/10 text-primary border-0">{user?.role === "USER" ? "Vehicle Owner" : user?.role}</Badge>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default OwnerDashboard;
