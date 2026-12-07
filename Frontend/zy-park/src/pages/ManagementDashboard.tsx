import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Car, CalendarCheck, AlertTriangle, DollarSign, Clock, MapPin, LogIn, LogOut, Ticket, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";

const stats = [
  { label: "Current Occupancy", value: "234/300", pct: 78, icon: Car, color: "text-primary" },
  { label: "Today's Bookings", value: "45", icon: CalendarCheck, color: "text-secondary" },
  { label: "Active Issues", value: "3", icon: AlertTriangle, color: "text-destructive" },
  { label: "Revenue Today", value: "$1,250", icon: DollarSign, color: "text-success" },
];

const activities = [
  { icon: LogIn, label: "Vehicle MH 04 XY 9876 entered", time: "2 min ago", type: "entry" },
  { icon: Ticket, label: "New booking #PKG2024045", time: "5 min ago", type: "booking" },
  { icon: AlertTriangle, label: "Blocking issue reported - B2", time: "8 min ago", type: "issue" },
  { icon: LogOut, label: "Vehicle KA 01 AB 3456 exited", time: "12 min ago", type: "exit" },
  { icon: Ticket, label: "New booking #PKG2024044", time: "15 min ago", type: "booking" },
  { icon: LogIn, label: "Vehicle MH 12 AB 1234 entered", time: "20 min ago", type: "entry" },
  { icon: AlertTriangle, label: "Wrong parking reported - A1", time: "25 min ago", type: "issue" },
  { icon: LogOut, label: "Vehicle DL 08 CD 7890 exited", time: "30 min ago", type: "exit" },
];

const hours = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  occupancy: Math.floor(Math.random() * 100 + 150),
  isPeak: i >= 9 && i <= 11 || i >= 17 && i <= 19,
}));

const ManagementDashboard = () => {
  const { logout } = useAuth();
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild><Link to="/"><ArrowLeft className="h-5 w-5" /></Link></Button>
            <h1 className="font-semibold">City Mall Parking</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-success/10 text-success border-0">Live</Badge>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <Button variant="ghost" size="sm" onClick={logout}><LogOut className="h-4 w-4" /></Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-lg p-4 card-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              {stat.pct !== undefined && (
                <Progress value={stat.pct} className="mt-2 h-2" />
              )}
            </div>
          ))}
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="slots">Slots</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Chart */}
            <div className="bg-card rounded-lg p-6 card-shadow">
              <h3 className="font-semibold mb-4">Live Occupancy (24h)</h3>
              <div className="flex items-end gap-1 h-40 overflow-x-auto">
                {hours.map((h) => (
                  <div key={h.hour} className="flex flex-col items-center flex-shrink-0" style={{ width: 28 }}>
                    <div
                      className={`w-5 rounded-t transition-all ${h.isPeak ? "bg-warning" : "bg-primary/60"}`}
                      style={{ height: `${(h.occupancy / 300) * 100}%` }}
                      title={`${h.hour}: ${h.occupancy}`}
                    />
                    <span className="text-[10px] text-muted-foreground mt-1 rotate-[-45deg] origin-top-left">{h.hour}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-primary/60" /> Normal</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-warning" /> Peak Hours</span>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-card rounded-lg p-6 card-shadow">
              <h3 className="font-semibold mb-4">Recent Activities</h3>
              <div className="space-y-3">
                {activities.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b last:border-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      a.type === "issue" ? "bg-destructive/10" : a.type === "booking" ? "bg-primary/10" : "bg-muted"
                    }`}>
                      <a.icon className={`h-4 w-4 ${
                        a.type === "issue" ? "text-destructive" : a.type === "booking" ? "text-primary" : "text-muted-foreground"
                      }`} />
                    </div>
                    <span className="flex-1 text-sm">{a.label}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {a.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="slots">
            <div className="bg-card rounded-lg p-6 card-shadow text-center text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-2 text-primary/50" />
              <p>Interactive slot management view</p>
              <p className="text-sm">Click on slots to manage availability</p>
              <Button className="mt-4" asChild><Link to="/slot-selection">View Slot Grid</Link></Button>
            </div>
          </TabsContent>

          <TabsContent value="bookings">
            <div className="bg-card rounded-lg p-6 card-shadow text-center text-muted-foreground">
              <CalendarCheck className="h-12 w-12 mx-auto mb-2 text-primary/50" />
              <p>45 bookings today</p>
              <p className="text-sm">Manage and review all bookings</p>
            </div>
          </TabsContent>

          <TabsContent value="issues">
            <div className="bg-card rounded-lg p-6 card-shadow text-center text-muted-foreground">
              <AlertTriangle className="h-12 w-12 mx-auto mb-2 text-destructive/50" />
              <p>3 active issues</p>
              <p className="text-sm">Review and resolve reported issues</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ManagementDashboard;
