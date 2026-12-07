import { Link } from "react-router-dom";
import { ArrowLeft, Users, Car, Bell, MapPin, TrendingUp, Download, FileText, BarChart3, Activity, Shield, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";

const kpis = [
  { label: "Total Users", value: "12,456", change: "+8.2%", icon: Users, color: "text-primary" },
  { label: "Active Vehicles", value: "8,234", change: "+3.1%", icon: Car, color: "text-secondary" },
  { label: "Alerts Today", value: "127", change: "-12%", icon: Bell, color: "text-destructive" },
  { label: "Resolution Rate", value: "94%", change: "+2.4%", icon: TrendingUp, color: "text-success" },
];

const recentAlerts = [
  { id: 1, vehicle: "MH 12 AB 1234", type: "Blocking", location: "City Mall - B2", time: "2 min ago", status: "Active", responseTime: "-" },
  { id: 2, vehicle: "KA 01 XY 9876", type: "Wrong Parking", location: "Tech Park - A1", time: "15 min ago", status: "Responded", responseTime: "3 min" },
  { id: 3, vehicle: "DL 08 CD 7890", type: "Emergency", location: "Central Plaza", time: "32 min ago", status: "Resolved", responseTime: "5 min" },
  { id: 4, vehicle: "MH 04 EF 5432", type: "Blocking", location: "Station Lot", time: "1 hr ago", status: "Resolved", responseTime: "8 min" },
  { id: 5, vehicle: "GJ 05 GH 1111", type: "Wrong Parking", location: "Airport P3", time: "2 hr ago", status: "Resolved", responseTime: "2 min" },
];

const topLocations = [
  { name: "City Mall Parking", issues: 45, occupancy: 89 },
  { name: "Tech Park Zone A", issues: 32, occupancy: 76 },
  { name: "Central Plaza", issues: 28, occupancy: 92 },
  { name: "Station Parking Lot", issues: 19, occupancy: 65 },
  { name: "Airport P3", issues: 12, occupancy: 54 },
];

const statusColor: Record<string, BadgeProps["variant"]> = {
  Active: "destructive",
  Responded: "default",
  Resolved: "secondary",
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild><Link to="/"><ArrowLeft className="h-5 w-5" /></Link></Button>
            <h1 className="font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-destructive/10 text-destructive border-0"><Shield className="h-3 w-3 mr-1" /> Admin</Badge>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <Button variant="ghost" size="sm" onClick={logout}>Sign Out</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpis.map((k) => (
            <div key={k.label} className="bg-card rounded-lg p-4 card-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{k.label}</span>
                <k.icon className={`h-5 w-5 ${k.color}`} />
              </div>
              <p className="text-2xl font-bold">{k.value}</p>
              <span className={`text-xs font-medium ${k.change.startsWith("+") ? "text-success" : "text-destructive"}`}>{k.change} vs last week</span>
            </div>
          ))}
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview"><BarChart3 className="h-4 w-4 mr-1" /> Overview</TabsTrigger>
            <TabsTrigger value="alerts"><Bell className="h-4 w-4 mr-1" /> Alerts</TabsTrigger>
            <TabsTrigger value="locations"><MapPin className="h-4 w-4 mr-1" /> Locations</TabsTrigger>
            <TabsTrigger value="reports"><FileText className="h-4 w-4 mr-1" /> Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Charts placeholder */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 card-shadow">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Activity className="h-5 w-5 text-primary" /> Daily Alert Trends</h3>
                <div className="flex items-end gap-1 h-32">
                  {[65, 80, 45, 90, 70, 55, 85, 95, 60, 75, 50, 88, 72, 68].map((v, i) => (
                    <div key={i} className="flex-1 bg-primary/60 rounded-t transition-all hover:bg-primary" style={{ height: `${v}%` }} />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Mon</span><span>Thu</span><span>Sun</span><span>Wed</span><span>Sat</span>
                </div>
              </div>
              <div className="bg-card rounded-lg p-6 card-shadow">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Clock className="h-5 w-5 text-secondary" /> Response Time Distribution</h3>
                <div className="space-y-3">
                  {[
                    { label: "< 2 min", pct: 35 },
                    { label: "2-5 min", pct: 40 },
                    { label: "5-10 min", pct: 15 },
                    { label: "10+ min", pct: 10 },
                  ].map((r) => (
                    <div key={r.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{r.label}</span>
                        <span className="text-muted-foreground">{r.pct}%</span>
                      </div>
                      <Progress value={r.pct} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* User Activity */}
            <div className="bg-card rounded-lg p-6 card-shadow">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Users className="h-5 w-5 text-primary" /> User Growth</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div><p className="text-2xl font-bold text-primary">12,456</p><p className="text-xs text-muted-foreground">Total Users</p></div>
                <div><p className="text-2xl font-bold text-secondary">1,234</p><p className="text-xs text-muted-foreground">This Month</p></div>
                <div><p className="text-2xl font-bold text-success">89%</p><p className="text-xs text-muted-foreground">Active Rate</p></div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="alerts">
            <div className="bg-card rounded-lg card-shadow overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="font-semibold">Recent Alerts</h3>
                <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" /> Export</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-3 font-medium">Vehicle</th>
                      <th className="text-left p-3 font-medium">Type</th>
                      <th className="text-left p-3 font-medium">Location</th>
                      <th className="text-left p-3 font-medium">Time</th>
                      <th className="text-left p-3 font-medium">Response</th>
                      <th className="text-left p-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAlerts.map((a) => (
                      <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30">
                        <td className="p-3 font-mono text-xs">{a.vehicle}</td>
                        <td className="p-3">{a.type}</td>
                        <td className="p-3">{a.location}</td>
                        <td className="p-3 text-muted-foreground">{a.time}</td>
                        <td className="p-3">{a.responseTime}</td>
                        <td className="p-3"><Badge variant={statusColor[a.status]}>{a.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="locations">
            <div className="bg-card rounded-lg card-shadow">
              <div className="p-4 border-b">
                <h3 className="font-semibold">Top Locations by Issues</h3>
              </div>
              <div className="divide-y">
                {topLocations.map((loc, i) => (
                  <div key={loc.name} className="flex items-center gap-4 p-4">
                    <span className="text-lg font-bold text-muted-foreground w-6">#{i + 1}</span>
                    <div className="flex-1">
                      <p className="font-medium">{loc.name}</p>
                      <p className="text-xs text-muted-foreground">{loc.issues} issues this week</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{loc.occupancy}%</p>
                      <Progress value={loc.occupancy} className="h-1.5 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <div className="bg-card rounded-lg p-6 card-shadow">
              <h3 className="font-semibold mb-4">Generate Reports</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Today", "This Week", "This Month", "Custom Range"].map((r) => (
                  <Button key={r} variant={r === "This Week" ? "default" : "outline"} size="sm">{r}</Button>
                ))}
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <FileText className="h-6 w-6 text-destructive" />
                  <span>Download PDF</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <Download className="h-6 w-6 text-success" />
                  <span>Export CSV</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <Bell className="h-6 w-6 text-primary" />
                  <span>Email Report</span>
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
