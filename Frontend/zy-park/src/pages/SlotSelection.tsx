import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type SlotStatus = "available" | "occupied" | "selected" | "reserved";

const generateSlots = (): { id: string; status: SlotStatus }[] => {
  const statuses: SlotStatus[] = ["available", "occupied", "reserved"];
  return Array.from({ length: 40 }, (_, i) => ({
    id: `B2-${String(i + 1).padStart(3, "0")}`,
    status: statuses[Math.floor(Math.random() * 3)] as SlotStatus,
  }));
};

const statusStyles: Record<SlotStatus, string> = {
  available: "bg-success/15 border-success/40 text-success hover:bg-success/25 cursor-pointer",
  occupied: "bg-muted border-muted-foreground/20 text-muted-foreground cursor-not-allowed",
  selected: "bg-warning/20 border-warning text-warning ring-2 ring-warning/50 cursor-pointer",
  reserved: "bg-primary/15 border-primary/40 text-primary cursor-not-allowed",
};

const SlotSelection = () => {
  const navigate = useNavigate();
  const [slots, setSlots] = useState(generateSlots);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [duration, setDuration] = useState("2");
  const pricePerHour = 5;

  const handleSelect = (id: string, status: SlotStatus) => {
    if (status === "occupied" || status === "reserved") return;
    setSlots((prev) =>
      prev.map((s) => ({
        ...s,
        status: s.id === id ? "selected" : s.status === "selected" ? "available" : s.status,
      }))
    );
    setSelectedSlot(id);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center h-14 px-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/find-parking")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="flex-1 text-center font-semibold">City Mall Parking</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-6 text-sm">
          {[
            { label: "Available", cls: "bg-success/20 border-success/40" },
            { label: "Occupied", cls: "bg-muted border-muted-foreground/20" },
            { label: "Selected", cls: "bg-warning/20 border-warning" },
            { label: "Reserved", cls: "bg-primary/15 border-primary/40" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded border ${l.cls}`} />
              <span className="text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 mb-8">
          {slots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => handleSelect(slot.id, slot.status)}
              className={`aspect-[3/2] rounded-md border text-xs font-mono font-medium flex items-center justify-center transition-all ${statusStyles[slot.status]}`}
              title={slot.id}
            >
              {slot.id.split("-")[1]}
            </button>
          ))}
        </div>

        {/* Selected Info */}
        {selectedSlot && (
          <div className="bg-card rounded-lg p-6 card-shadow space-y-4 animate-scale-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Selected Slot</p>
                <p className="text-2xl font-bold font-mono">{selectedSlot}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-semibold">Standard</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">${pricePerHour}/hour</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground block mb-1">Start Time</label>
                <Select defaultValue="now">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">Now - 10:30 AM</SelectItem>
                    <SelectItem value="11">11:00 AM</SelectItem>
                    <SelectItem value="1130">11:30 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground block mb-1">Duration</label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 hour</SelectItem>
                    <SelectItem value="2">2 hours</SelectItem>
                    <SelectItem value="3">3 hours</SelectItem>
                    <SelectItem value="4">4 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <span className="font-medium">Total</span>
              <span className="text-2xl font-bold text-primary">${pricePerHour * parseInt(duration)}</span>
            </div>

            <Button className="w-full h-12 text-base" onClick={() => navigate("/booking-confirmation")}>
              Confirm Booking
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default SlotSelection;
