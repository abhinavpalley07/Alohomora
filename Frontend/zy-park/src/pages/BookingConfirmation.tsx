import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, Clock, Navigation, CalendarPlus, Share2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const BookingConfirmation = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        {/* Success */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4 animate-check-bounce">
            <CheckCircle2 className="h-12 w-12 text-success" />
          </div>
          <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
        </div>

        {/* Details Card */}
        <div className="bg-card rounded-lg p-6 card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Booking ID</p>
              <p className="font-mono font-bold">#PKG2024001</p>
            </div>
            <Badge className="bg-success/10 text-success border-0">✓ Confirmed</Badge>
          </div>

          {/* QR */}
          <div className="bg-muted rounded-lg p-6 flex items-center justify-center">
            <div className="w-32 h-32 bg-foreground/5 rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
              <QrCode className="h-16 w-16 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-3">
            {[
              { icon: MapPin, label: "Location", value: "City Mall Parking" },
              { icon: MapPin, label: "Slot", value: "B2-047" },
              { icon: Clock, label: "Time", value: "10:30 AM - 12:30 PM" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <span className="font-medium text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Navigation, label: "Navigate" },
            { icon: CalendarPlus, label: "Calendar" },
            { icon: Share2, label: "Share" },
          ].map((action) => (
            <button key={action.label} className="bg-card rounded-lg p-4 card-shadow flex flex-col items-center gap-2 hover:card-shadow-hover transition-all">
              <action.icon className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium">{action.label}</span>
            </button>
          ))}
        </div>

        <Button variant="ghost" asChild className="w-full">
          <Link to="/dashboard/owner">View My Bookings</Link>
        </Button>
        <Button variant="ghost" asChild className="w-full">
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
