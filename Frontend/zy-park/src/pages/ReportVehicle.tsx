import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Image, Keyboard, CircleAlert, Ban, AlertTriangle, FileText, CheckCircle2, MessageSquare, Clock, Eye, MapPin, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const StepIndicator = ({ current, total }: { current: number; total: number }) => (
  <div className="flex items-center gap-2 justify-center">
    {Array.from({ length: total }).map((_, i) => (
      <div key={i} className={`h-2 rounded-full transition-all ${i < current ? "w-8 bg-primary" : i === current ? "w-8 bg-primary/50" : "w-2 bg-muted"}`} />
    ))}
  </div>
);

const issueTypes = [
  { id: "blocking", icon: Ban, label: "Blocking My Vehicle", color: "text-destructive" },
  { id: "wrongly", icon: AlertTriangle, label: "Wrongly Parked", color: "text-warning" },
  { id: "emergency", icon: CircleAlert, label: "Emergency - Need Immediate Removal", color: "text-destructive" },
  { id: "other", icon: FileText, label: "Other Issue", color: "text-muted-foreground" },
];

const timelineSteps = [
  { icon: CheckCircle2, label: "Alert sent", done: true },
  { icon: Clock, label: "Awaiting response", done: true },
  { icon: Eye, label: "Owner viewing message", done: true },
  { icon: MessageSquare, label: "Owner responded", done: false },
];

const ReportVehicle = () => {
  const [step, setStep] = useState(0);
  const [plateNumber, setPlateNumber] = useState("");
  const [selectedIssue, setSelectedIssue] = useState("blocking");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center h-14 px-4">
          <Button variant="ghost" size="icon" onClick={() => step > 0 ? setStep(step - 1) : navigate("/")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="flex-1 text-center font-semibold">Report Vehicle</h1>
          <Button variant="ghost" size="icon"><HelpCircle className="h-5 w-5" /></Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-lg">
        {/* Step 0: Identify */}
        {step === 0 && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Identify the Vehicle</h2>
              <p className="text-muted-foreground">Choose how you want to identify the blocking vehicle</p>
            </div>

            {[
              { icon: Camera, title: "Scan Number Plate", desc: "Use camera to auto-detect", action: "Start Scanning" },
              { icon: Image, title: "Upload Photo", desc: "Select from gallery", action: "Choose Photo" },
            ].map((card) => (
              <button
                key={card.title}
                onClick={() => { setPlateNumber("MH 12 AB 1234"); setStep(1); }}
                className="w-full bg-card rounded-lg p-6 card-shadow hover:card-shadow-hover transition-all text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <card.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{card.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{card.desc}</p>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-0">{card.action}</Badge>
              </button>
            ))}

            {/* Manual Entry */}
            <div className="bg-card rounded-lg p-6 card-shadow text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Keyboard className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-1">Type Manually</h3>
              <p className="text-muted-foreground text-sm mb-4">Enter plate number</p>
              <Input
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                placeholder="e.g., MH 12 AB 1234"
                className="text-center font-mono tracking-widest text-lg mb-4"
              />
              <Button className="w-full" disabled={!plateNumber.trim()} onClick={() => setStep(1)}>Continue</Button>
            </div>

            <StepIndicator current={0} total={3} />
          </div>
        )}

        {/* Step 1: Issue Selection */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-card rounded-lg p-4 card-shadow flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Vehicle</span>
              <span className="font-mono font-semibold tracking-wider">{plateNumber}</span>
            </div>

            <div className="space-y-3">
              {issueTypes.map((issue) => (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssue(issue.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                    selectedIssue === issue.id ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <issue.icon className={`h-6 w-6 ${selectedIssue === issue.id ? "text-primary" : issue.color}`} />
                  <span className="font-medium">{issue.label}</span>
                  {selectedIssue === issue.id && <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />}
                </button>
              ))}
            </div>

            <div className="bg-card rounded-lg p-4 card-shadow">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Auto-detected</span>
              </div>
              <p className="font-medium">Mall Parking - Level B2</p>
              <button className="text-primary text-sm mt-1">Change Location</button>
            </div>

            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any additional details..."
              className="min-h-[80px]"
            />

            <Button className="w-full h-12 text-base" onClick={() => setStep(2)}>
              <CircleAlert className="mr-2 h-5 w-5" /> Notify Vehicle Owner
            </Button>

            <StepIndicator current={1} total={3} />
          </div>
        )}

        {/* Step 2: Success */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in text-center">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto animate-check-bounce">
              <CheckCircle2 className="h-12 w-12 text-success" />
            </div>

            <div className="bg-card rounded-lg p-6 card-shadow">
              <h2 className="text-xl font-bold mb-1">Owner Notified Successfully!</h2>
              <p className="text-muted-foreground mb-4">Vehicle: {plateNumber}</p>
              <Badge className="bg-success/10 text-success border-0">🟢 Delivered</Badge>
            </div>

            {/* Timeline */}
            <div className="bg-card rounded-lg p-6 card-shadow text-left">
              <h3 className="font-semibold mb-4">Live Status</h3>
              <div className="space-y-4">
                {timelineSteps.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${s.done ? "bg-success/10" : "bg-muted"}`}>
                      <s.icon className={`h-4 w-4 ${s.done ? "text-success" : "text-muted-foreground"}`} />
                    </div>
                    <span className={s.done ? "font-medium" : "text-muted-foreground"}>{s.label}</span>
                    {i === 2 && <Badge variant="outline" className="ml-auto text-xs">Just now</Badge>}
                  </div>
                ))}
              </div>
            </div>

            {/* Response */}
            <div className="bg-card rounded-lg p-4 card-shadow text-left border-l-4 border-primary">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <span className="font-medium text-sm">Vehicle Owner</span>
                  <span className="text-xs text-muted-foreground ml-2">2 mins ago</span>
                </div>
              </div>
              <p className="text-sm">"Coming in 5 minutes"</p>
            </div>

            <div className="flex flex-col gap-3">
              <Button className="w-full h-12" variant="default">Report Resolved</Button>
              <Button variant="ghost" onClick={() => setStep(0)}>Send Another Alert</Button>
              <Button variant="ghost" asChild><Link to="/">Go Home</Link></Button>
            </div>

            <StepIndicator current={2} total={3} />
          </div>
        )}
      </main>
    </div>
  );
};

export default ReportVehicle;
