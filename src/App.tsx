import { useState } from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import {
  AuthProvider,
  useAuth,
} from "./components/AuthContext";
import { CompanyProvider } from "./components/CompanyContext";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { VoucherEntry } from "./components/VoucherEntry";
import { LedgerManagement } from "./components/LedgerManagement";
import { InventoryManagement } from "./components/InventoryManagement";
import { StockManagement } from "./components/StockManagement";
import { Reports } from "./components/Reports";
import { GSTManagement } from "./components/GSTManagement";
import { Banking } from "./components/Banking";
import { Payroll } from "./components/Payroll";
import { Settings } from "./components/Settings";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";

function AppContent() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [authView, setAuthView] = useState<"login" | "signup">(
    "login",
  );
  const { user } = useAuth();

  const renderActiveModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard />;
      case "voucher-entry":
        return <VoucherEntry />;
      case "ledger":
        return <LedgerManagement />;
      case "inventory":
        return <InventoryManagement />;
      case "stock":
        return <StockManagement />;
      case "reports":
        return <Reports />;
      case "gst":
        return <GSTManagement />;
      case "banking":
        return <Banking />;
      case "payroll":
        return <Payroll />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    if (authView === "login") {
      return (
        <Login onSwitchToSignup={() => setAuthView("signup")} />
      );
    } else {
      return (
        <SignUp onSwitchToLogin={() => setAuthView("login")} />
      );
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
      />
      <div className="flex-1 overflow-auto">
        {renderActiveModule()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CompanyProvider>
          <AppContent />
        </CompanyProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}