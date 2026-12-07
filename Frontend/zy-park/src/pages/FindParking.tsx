import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search, Star, Car, Zap, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const parkingSpots = [
  { id: 1, name: "City Mall Parking", address: "123 Main St, Level B1-B3", distance: "0.3 km", available: 45, total: 300, price: 5, rating: 4.5, features: ["Covered", "24/7", "EV Charging"] },
  { id: 2, name: "Central Plaza Garage", address: "456 Oak Ave, Underground", distance: "0.8 km", available: 12, total: 150, price: 3, rating: 4.2, features: ["Covered", "24/7"] },
  { id: 3, name: "Station Parking Lot", address: "789 Railway Rd, Open Air", distance: "1.2 km", available: 0, total: 80, price: 2, rating: 3.8, features: ["24/7"] },
  { id: 4, name: "Tech Park Complex", address: "321 Innovation Dr, Multi-level", distance: "1.5 km", available: 78, total: 200, price: 4, rating: 4.7, features: ["Covered", "EV Charging"] },
  { id: 5, name: "Green Valley Parking", address: "555 Garden Lane", distance: "2.1 km", available: 5, total: 60, price: 2, rating: 4.0, features: ["Covered"] },
];

const filters = [
  { label: "Nearest", icon: MapPin },
  { label: "Cheapest", icon: Star },
  { label: "Covered", icon: Shield },
  { label: "24/7", icon: Clock },
  { label: "EV Charging", icon: Zap },
];

const getAvailabilityColor = (available: number, total: number) => {
  const pct = available / total;
  if (pct === 0) return "bg-destructive text-destructive-foreground";
  if (pct < 0.1) return "bg-warning text-warning-foreground";
  return "bg-success text-success-foreground";
};

const FindParking = () => {
  const [activeFilter, setActiveFilter] = useState("Nearest");
  const [search, setSearch] = useState("");

  const filteredSpots = parkingSpots
    .filter((spot) => {
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        spot.name.toLowerCase().includes(query) ||
        spot.address.toLowerCase().includes(query);
      if (!matchesSearch) return false;
      if (activeFilter === "Covered" || activeFilter === "24/7" || activeFilter === "EV Charging") {
        return spot.features.includes(activeFilter);
      }
      return true;
    })
    .sort((a, b) => {
      if (activeFilter === "Cheapest") return a.price - b.price;
      return parseFloat(a.distance) - parseFloat(b.distance);
    });

  return (
    <div className="min-h-screen bg-background">
      {/* Map placeholder */}
      <div className="relative h-[40vh] bg-gradient-to-b from-primary/20 to-primary/5 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-16 w-16 mx-auto mb-2 text-primary animate-bounce" />
            <p className="text-sm font-medium">Interactive Map View</p>
            <p className="text-xs">Showing nearby parking locations</p>
          </div>
          {/* Mock pins */}
          {[
            { top: "25%", left: "30%", color: "bg-success" },
            { top: "40%", left: "60%", color: "bg-warning" },
            { top: "55%", left: "45%", color: "bg-destructive" },
            { top: "35%", left: "70%", color: "bg-success" },
            { top: "50%", left: "25%", color: "bg-success" },
          ].map((pin, i) => (
            <div key={i} className="absolute" style={{ top: pin.top, left: pin.left }}>
              <div className={`w-4 h-4 rounded-full ${pin.color} ring-4 ring-background card-shadow`} />
            </div>
          ))}
        </div>

        {/* Search bar */}
        <div className="absolute top-4 left-4 right-4">
          <div className="bg-card rounded-lg card-shadow p-2 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary ml-2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destination..."
              className="border-0 bg-transparent focus-visible:ring-0 shadow-none"
            />
            <Button size="icon" variant="ghost"><Search className="h-5 w-5" /></Button>
          </div>
        </div>

        <Button variant="ghost" size="icon" asChild className="absolute top-4 left-4 hidden">
          <Link to="/"><span>Back</span></Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map((f) => (
            <button
              key={f.label}
              onClick={() => setActiveFilter(f.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeFilter === f.label
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <f.icon className="h-4 w-4" />
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="container mx-auto px-4 py-6 space-y-4">
        {filteredSpots.length === 0 ? (
          <div className="bg-card rounded-lg p-8 card-shadow text-center text-muted-foreground">
            No parking locations match your search or filter.
          </div>
        ) : (
          filteredSpots.map((spot, i) => (
            <div key={spot.id} className="bg-card rounded-lg p-4 card-shadow animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{spot.name}</h3>
                    <Badge variant="outline" className="text-xs">{spot.distance}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{spot.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">${spot.price}</p>
                  <p className="text-xs text-muted-foreground">/hour</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge className={`${getAvailabilityColor(spot.available, spot.total)} text-xs`}>
                    <Car className="h-3 w-3 mr-1" />
                    {spot.available}/{spot.total}
                  </Badge>
                  <div className="flex gap-1">
                    {spot.features.map((f) => (
                      <Badge key={f} variant="outline" className="text-xs">{f}</Badge>
                    ))}
                  </div>
                </div>
                {spot.available === 0 ? (
                  <Button size="sm" disabled>Full</Button>
                ) : (
                  <Button size="sm" asChild>
                    <Link to="/slot-selection">Book Now</Link>
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Back to home */}
      <div className="container mx-auto px-4 pb-8 text-center">
        <Button variant="ghost" asChild><Link to="/">← Back to Home</Link></Button>
      </div>
    </div>
  );
};

export default FindParking;
