import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "USER" | "MANAGER" | "ADMIN";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

const DEMO_USERS: Record<UserRole, AppUser> = {
  USER: { id: "demo-user", name: "Aarna Sharma", email: "aarna@smartpark.com", role: "USER" },
  MANAGER: { id: "demo-manager", name: "Raj Patel", email: "raj@citymall.com", role: "MANAGER" },
  ADMIN: { id: "demo-admin", name: "Priya Singh", email: "priya@smartpark.com", role: "ADMIN" },
};

interface AuthContextType {
  user: AppUser | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  loginAsDemo: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(() => {
    try {
      const saved = sessionStorage.getItem("smartpark_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      sessionStorage.removeItem("smartpark_user");
      return null;
    }
  });

  const login = (email: string, _password: string, role: UserRole): boolean => {
    const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const u: AppUser = { id, name: email.split("@")[0], email, role };
    setUser(u);
    sessionStorage.setItem("smartpark_user", JSON.stringify(u));
    return true;
  };

  const loginAsDemo = (role: UserRole) => {
    const u = DEMO_USERS[role];
    setUser(u);
    sessionStorage.setItem("smartpark_user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("smartpark_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, loginAsDemo, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
