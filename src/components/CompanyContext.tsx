import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useAuth } from "./AuthContext";

interface Company {
  id: string;
  name: string;
  industry: string;
  financialYear: string;
  address: string;
  gstin: string;
  createdAt: string;
}

interface CompanyContextType {
  companies: Company[];
  activeCompany: Company | null;
  createCompany: (company: Omit<Company, "id" | "createdAt">) => void;
  switchCompany: (companyId: string) => void;
  deleteCompany: (companyId: string) => void;
  updateCompany: (companyId: string, updates: Partial<Company>) => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function CompanyProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [activeCompany, setActiveCompany] = useState<Company | null>(null);

  // Load companies when user changes
  useEffect(() => {
    if (user) {
      const savedCompanies = localStorage.getItem(`companies_${user.email}`);
      if (savedCompanies) {
        const parsedCompanies = JSON.parse(savedCompanies);
        setCompanies(parsedCompanies);

        // Load active company
        const activeCompanyId = localStorage.getItem(
          `activeCompany_${user.email}`,
        );
        if (activeCompanyId) {
          const active = parsedCompanies.find(
            (c: Company) => c.id === activeCompanyId,
          );
          if (active) {
            setActiveCompany(active);
          } else if (parsedCompanies.length > 0) {
            setActiveCompany(parsedCompanies[0]);
          }
        } else if (parsedCompanies.length > 0) {
          setActiveCompany(parsedCompanies[0]);
        }
      }
    } else {
      setCompanies([]);
      setActiveCompany(null);
    }
  }, [user]);

  const createCompany = (companyData: Omit<Company, "id" | "createdAt">) => {
    if (!user) return;

    const newCompany: Company = {
      ...companyData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    const updatedCompanies = [...companies, newCompany];
    setCompanies(updatedCompanies);
    localStorage.setItem(
      `companies_${user.email}`,
      JSON.stringify(updatedCompanies),
    );

    // Set as active if it's the first company
    if (companies.length === 0) {
      setActiveCompany(newCompany);
      localStorage.setItem(`activeCompany_${user.email}`, newCompany.id);
    }
  };

  const switchCompany = (companyId: string) => {
    if (!user) return;

    const company = companies.find((c) => c.id === companyId);
    if (company) {
      setActiveCompany(company);
      localStorage.setItem(`activeCompany_${user.email}`, companyId);
    }
  };

  const deleteCompany = (companyId: string) => {
    if (!user) return;

    const updatedCompanies = companies.filter((c) => c.id !== companyId);
    setCompanies(updatedCompanies);
    localStorage.setItem(
      `companies_${user.email}`,
      JSON.stringify(updatedCompanies),
    );

    // If deleting active company, switch to first available
    if (activeCompany?.id === companyId) {
      if (updatedCompanies.length > 0) {
        setActiveCompany(updatedCompanies[0]);
        localStorage.setItem(
          `activeCompany_${user.email}`,
          updatedCompanies[0].id,
        );
      } else {
        setActiveCompany(null);
        localStorage.removeItem(`activeCompany_${user.email}`);
      }
    }
  };

  const updateCompany = (companyId: string, updates: Partial<Company>) => {
    if (!user) return;

    const updatedCompanies = companies.map((c) =>
      c.id === companyId ? { ...c, ...updates } : c,
    );
    setCompanies(updatedCompanies);
    localStorage.setItem(
      `companies_${user.email}`,
      JSON.stringify(updatedCompanies),
    );

    // Update active company if it's the one being updated
    if (activeCompany?.id === companyId) {
      setActiveCompany({ ...activeCompany, ...updates });
    }
  };

  return (
    <CompanyContext.Provider
      value={{
        companies,
        activeCompany,
        createCompany,
        switchCompany,
        deleteCompany,
        updateCompany,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error("useCompany must be used within CompanyProvider");
  }
  return context;
}
