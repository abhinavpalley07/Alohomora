import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ParkingCircle, User, Building2, ShieldCheck, LogIn, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, UserRole } from "@/contexts/AuthContext";

const ROLES: { value: UserRole; label: string; icon: typeof User; desc: string }[] = [
  { value: "USER", label: "Vehicle Owner", icon: User, desc: "Manage vehicles & bookings" },
  { value: "MANAGER", label: "Parking Manager", icon: Building2, desc: "Manage parking facility" },
  { value: "ADMIN", label: "System Admin", icon: ShieldCheck, desc: "Full system access" },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("USER");
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const redirectForRole = (role: UserRole) => {
    const paths: Record<UserRole, string> = { USER: "/dashboard/owner", MANAGER: "/dashboard/manager", ADMIN: "/dashboard/admin" };
    navigate(paths[role]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password, selectedRole)) {
      redirectForRole(selectedRole);
    }
  };

  const handleDemo = (role: UserRole) => {
    loginAsDemo(role);
    redirectForRole(role);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center h-14 px-4">
          <Button variant="ghost" size="icon" asChild><Link to="/"><ArrowLeft className="h-5 w-5" /></Link></Button>
          <h1 className="flex-1 text-center font-semibold">Sign In</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-2">
              <ParkingCircle className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gradient">SmartPark</span>
            </div>
            <p className="text-muted-foreground text-sm">Sign in to access your dashboard</p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-3">
            {ROLES.map((r) => (
              <button
                key={r.value}
                onClick={() => setSelectedRole(r.value)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all text-center ${
                  selectedRole === r.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/40"
                }`}
              >
                <r.icon className={`h-5 w-5 ${selectedRole === r.value ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-xs font-medium leading-tight">{r.label}</span>
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full h-12 text-base">
              <LogIn className="mr-2 h-5 w-5" /> Sign In as {ROLES.find((r) => r.value === selectedRole)?.label}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Quick Demo Access</span>
            </div>
          </div>

          {/* Demo Buttons */}
          <div className="space-y-2">
            {ROLES.map((r) => (
              <Button
                key={r.value}
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => handleDemo(r.value)}
              >
                <r.icon className="h-4 w-4 text-primary" />
                <span>Login as Demo {r.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">{r.desc}</span>
              </Button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
