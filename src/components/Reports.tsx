import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { FileText, TrendingUp, BarChart3, FileBarChart, PieChart } from 'lucide-react';

export function Reports() {
  const reportCategories = [
    {
      name: 'Financial Reports',
      icon: TrendingUp,
      reports: [
        'Balance Sheet',
        'Profit & Loss Account',
        'Trial Balance',
        'Cash Flow Statement',
      ]
    },
    {
      name: 'Accounting Reports',
      icon: FileText,
      reports: [
        'Day Book',
        'Ledger Report',
        'Outstanding Reports',
        'Bill-wise Details',
      ]
    },
    {
      name: 'Inventory Reports',
      icon: BarChart3,
      reports: [
        'Stock Summary',
        'Stock Movement',
        'Reorder Status',
        'Item-wise Profit',
      ]
    },
    {
      name: 'GST Reports',
      icon: FileBarChart,
      reports: [
        'GSTR-1',
        'GSTR-2',
        'GSTR-3B',
        'HSN Summary',
      ]
    },
    {
      name: 'Sales Reports',
      icon: TrendingUp,
      reports: [
        'Sales Register',
        'Sales Summary',
        'Customer-wise Sales',
        'Product-wise Sales',
      ]
    },
    {
      name: 'Purchase Reports',
      icon: PieChart,
      reports: [
        'Purchase Register',
        'Purchase Summary',
        'Supplier-wise Purchase',
        'Product-wise Purchase',
      ]
    },
  ];

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6">
        <h1 className="text-gray-900 dark:text-white">Reports</h1>
        <p className="text-gray-600 dark:text-gray-400">Generate comprehensive business reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportCategories.map((category, index) => (
          <Card key={index} className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 dark:text-white">
                <category.icon className="h-5 w-5" />
                {category.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {category.reports.map((report, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      <span className="text-sm dark:text-white">{report}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
