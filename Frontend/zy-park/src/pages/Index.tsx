import { Link } from "react-router-dom";
import { Car, MapPin, Shield, AlertTriangle, ParkingCircle, ChevronRight, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-parking.jpg";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const dashboardPath = (role?: string) => {
  if (role === "MANAGER") return "/dashboard/manager";
  if (role === "ADMIN") return "/dashboard/admin";
  return "/dashboard/owner";
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <ParkingCircle className="h-7 w-7 text-primary" />
          <span className="text-gradient">SmartPark</span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild><Link to="/report">Report Issue</Link></Button>
          <Button variant="ghost" asChild><Link to="/find-parking">Find Parking</Link></Button>
          {isAuthenticated ? (
            <>
              <Button variant="ghost" asChild><Link to={dashboardPath(user?.role)}>Dashboard</Link></Button>
              <Badge className="bg-primary/10 text-primary border-0 text-xs">{user?.name}</Badge>
              <Button variant="ghost" size="sm" onClick={logout}><LogOut className="h-4 w-4 mr-1" /> Sign Out</Button>
            </>
          ) : (
            <Button asChild><Link to="/login">Sign In</Link></Button>
          )}
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-card p-4 flex flex-col gap-2 animate-fade-in">
          <Button variant="ghost" asChild className="justify-start" onClick={() => setOpen(false)}><Link to="/report">Report Issue</Link></Button>
          <Button variant="ghost" asChild className="justify-start" onClick={() => setOpen(false)}><Link to="/find-parking">Find Parking</Link></Button>
          {isAuthenticated ? (
            <>
              <Button variant="ghost" asChild className="justify-start" onClick={() => setOpen(false)}><Link to={dashboardPath(user?.role)}>Dashboard</Link></Button>
              <Button variant="ghost" className="justify-start" onClick={() => { logout(); setOpen(false); }}><LogOut className="h-4 w-4 mr-2" /> Sign Out ({user?.name})</Button>
            </>
          ) : (
            <Button asChild onClick={() => setOpen(false)}><Link to="/login">Sign In</Link></Button>
          )}
        </div>
      )}
    </nav>
  );
};

const quickCards = [
  {
    icon: AlertTriangle,
    title: "Vehicle Blocked?",
    description: "Notify owner in seconds",
    link: "/report",
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  {
    icon: MapPin,
    title: "Find Parking",
    description: "View available slots nearby",
    link: "/find-parking",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Register Vehicle",
    description: "Get alerts if you're blocking",
    link: "/dashboard/owner",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Smart parking garage" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground mb-4 leading-tight animate-fade-in">
              Smart Parking <br />Made <span className="text-primary">Simple</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Report blocked vehicles • Find parking • Book slots instantly
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Button size="lg" asChild className="text-base px-8 h-12">
                <Link to="/report">
                  <AlertTriangle className="mr-2 h-5 w-5" /> Report a Vehicle
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
                <Link to="/find-parking">
                  <MapPin className="mr-2 h-5 w-5" /> Find Parking Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="container mx-auto px-4 -mt-12 relative z-10 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {quickCards.map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="group bg-card rounded-lg p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-lg ${card.bg} flex items-center justify-center mb-4`}>
                <card.icon className={`h-7 w-7 ${card.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-1">{card.title}</h3>
              <p className="text-muted-foreground text-sm mb-3">{card.description}</p>
              <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Get started <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <ParkingCircle className="h-5 w-5 text-primary" />
            SmartPark
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">About</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
