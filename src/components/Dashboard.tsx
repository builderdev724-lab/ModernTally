import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Users,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { useCompany } from './CompanyContext';
import { CompanyManagement } from './CompanyManagement';

export function Dashboard() {
  const { user } = useAuth();
  const { activeCompany } = useCompany();
  
  const getCurrencySymbol = (code: string) => {
    const currencies: Record<string, string> = {
      'INR': '₹',
      'USD': '$',
      'GBP': '£',
      'AED': 'د.إ',
      'SGD': 'S$',
      'AUD': 'A$',
      'CAD': 'C$',
      'EUR': '€',
    };
    return currencies[code] || '₹';
  };

  const currencySymbol = getCurrencySymbol(user?.currency || 'INR');

  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {activeCompany ? `Company: ${activeCompany.name}` : 'No company selected'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Financial Year: {activeCompany?.financialYear || '2025-26'}
          </p>
          <p className="text-sm text-gray-900 dark:text-white">Today: November 13, 2025</p>
        </div>
      </div>

      {/* Company Management Section */}
      <CompanyManagement />

      {/* Key Metrics - Only show if company is selected */}
      {activeCompany && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm dark:text-gray-300">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl dark:text-white">{currencySymbol}0</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">No data available</p>
              </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm dark:text-gray-300">Total Expenses</CardTitle>
                <ShoppingCart className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl dark:text-white">{currencySymbol}0</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">No data available</p>
              </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm dark:text-gray-300">Stock Value</CardTitle>
                <Package className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl dark:text-white">{currencySymbol}0</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">No data available</p>
              </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm dark:text-gray-300">Pending Receivables</CardTitle>
                <Users className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl dark:text-white">{currencySymbol}0</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">No data available</p>
              </CardContent>
            </Card>
          </div>

          {/* Empty State */}
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Data Available</h3>
                <p className="text-gray-600 dark:text-gray-400">Start by creating vouchers, ledgers, and inventory items to see your dashboard come to life.</p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}