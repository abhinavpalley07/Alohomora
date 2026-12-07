import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle, MapPin, Clock, MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

const AlertNotification = () => {
  const [responded, setResponded] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  const quickResponses = [
    { emoji: "🏃", label: "On my way" },
    { emoji: "⏱", label: "5 minutes" },
    { emoji: "📞", label: "Call me" },
    { emoji: "✍️", label: "Custom reply" },
  ];

  const handleResponse = (label: string) => {
    if (label === "Custom reply") {
      setShowCustom(true);
      return;
    }
    setResponded(true);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        {!responded ? (
          <div className="bg-card rounded-lg overflow-hidden card-shadow">
            {/* Red header */}
            <div className="bg-destructive p-4 flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-destructive-foreground" />
              <div className="flex-1">
                <p className="font-bold text-destructive-foreground">URGENT: Your Vehicle Alert</p>
              </div>
              <Button variant="ghost" size="icon" asChild className="text-destructive-foreground hover:bg-destructive-foreground/10">
                <Link to="/dashboard/owner"><X className="h-5 w-5" /></Link>
              </Button>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2"><span className="text-muted-foreground">Vehicle:</span> <span className="font-mono font-semibold">MH 12 AB 1234</span></p>
                <p className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-destructive" /> Your vehicle is blocking someone</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> Mall Parking - Level B2</p>
                <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Just now</p>
              </div>

              {/* Map preview */}
              <div className="h-32 rounded-lg bg-primary/5 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-primary/50" />
              </div>

              {!showCustom ? (
                <div className="grid grid-cols-2 gap-3">
                  {quickResponses.map((r) => (
                    <button
                      key={r.label}
                      onClick={() => handleResponse(r.label)}
                      className="bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg p-4 text-center transition-all font-medium text-sm"
                    >
                      <span className="text-xl block mb-1">{r.emoji}</span>
                      {r.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <Textarea value={customMsg} onChange={(e) => setCustomMsg(e.target.value)} placeholder="Type your response..." />
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => setShowCustom(false)}>Cancel</Button>
                    <Button className="flex-1" onClick={() => setResponded(true)}>Send</Button>
                  </div>
                </div>
              )}

              <Button variant="ghost" className="w-full" asChild>
                <Link to="/dashboard/owner">View Full Details</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-lg p-8 card-shadow text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto animate-check-bounce">
              <MessageSquare className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-xl font-bold">Response Sent!</h2>
            <p className="text-muted-foreground">The reporter has been notified of your response.</p>
            <div className="flex flex-col gap-2 pt-4">
              <Button asChild><Link to="/dashboard/owner">Go to Dashboard</Link></Button>
              <Button variant="ghost" asChild><Link to="/">Go Home</Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertNotification;
