import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Package,
  TrendingUp,
  FileBarChart,
  Receipt,
  Building2,
  Users,
  Settings as SettingsIcon,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useAuth } from "./AuthContext";
import { useCompany } from "./CompanyContext";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
}

export function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { companies, activeCompany, switchCompany } = useCompany();

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "voucher-entry",
      label: "Voucher Entry",
      icon: FileText,
    },
    {
      id: "ledger",
      label: "Ledgers",
      icon: BookOpen,
    },
    {
      id: "inventory",
      label: "Inventory",
      icon: Package,
    },
    {
      id: "stock",
      label: "Stock",
      icon: TrendingUp,
    },
    {
      id: "gst",
      label: "GST",
      icon: Receipt,
    },
    {
      id: "banking",
      label: "Banking",
      icon: Building2,
    },
    {
      id: "payroll",
      label: "Payroll",
      icon: Users,
    },
    {
      id: "reports",
      label: "Reports",
      icon: FileBarChart,
    },
  ];

  return (
    <div className="w-64 bg-blue-900 dark:bg-gray-800 text-white flex flex-col">
      <div className="p-4 border-b border-blue-800 dark:border-gray-700">
        <h1 className="text-xl">Tally ERP</h1>
        <p className="text-sm text-blue-200 dark:text-gray-400">
          {user?.name || "User"}
        </p>
      </div>

      {/* Company Selector */}
      {companies.length > 0 && (
        <div className="p-3 border-b border-blue-800 dark:border-gray-700">
          <label className="text-xs text-blue-200 dark:text-gray-400 mb-1 block">
            Active Company
          </label>
          <Select value={activeCompany?.id || ""} onValueChange={switchCompany}>
            <SelectTrigger className="bg-blue-800 dark:bg-gray-700 border-blue-700 dark:border-gray-600 text-white">
              <SelectValue placeholder="Select company">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Building2 className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">
                    {activeCompany?.name || "Select company"}
                  </span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-blue-800 dark:bg-gray-700 border-blue-700 dark:border-gray-600 text-white">
              {companies.map((company) => (
                <SelectItem
                  key={company.id}
                  value={company.id}
                  className="hover:bg-blue-700 dark:hover:bg-gray-600"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span>{company.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto p-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors mb-1 ${
              activeModule === item.id
                ? "bg-blue-700 dark:bg-gray-700 text-white"
                : "hover:bg-blue-800 dark:hover:bg-gray-700"
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-800 dark:border-gray-700 space-y-2">
        <button
          onClick={() => setActiveModule("settings")}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
            activeModule === "settings"
              ? "bg-blue-700 dark:bg-gray-700 text-white"
              : "hover:bg-blue-800 dark:hover:bg-gray-700"
          }`}
        >
          <SettingsIcon size={20} />
          <span>Settings</span>
        </button>
        <Button
          onClick={toggleTheme}
          variant="outline"
          className="w-full bg-transparent border-blue-700 dark:border-gray-600 text-white hover:bg-blue-800 dark:hover:bg-gray-700"
        >
          {theme === "light" ? (
            <>
              <Moon size={20} className="mr-2" />
              <span>Dark Mode</span>
            </>
          ) : (
            <>
              <Sun size={20} className="mr-2" />
              <span>Light Mode</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
