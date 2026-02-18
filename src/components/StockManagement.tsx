import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { TrendingUp } from 'lucide-react';

export function StockManagement() {
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6">
        <h1 className="text-gray-900 dark:text-white">Stock Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Track stock movements, levels, and aging</p>
      </div>

      <Tabs defaultValue="summary">
        <TabsList className="mb-6 bg-white dark:bg-gray-800">
          <TabsTrigger value="summary">Stock Summary</TabsTrigger>
          <TabsTrigger value="movements">Stock Movements</TabsTrigger>
          <TabsTrigger value="reorder">Reorder Levels</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Stock Summary Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Stock Data</h3>
                <p className="text-gray-600 dark:text-gray-400">Create stock items and record transactions to see summary</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movements">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Stock Movement Register</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Stock Movements</h3>
                <p className="text-gray-600 dark:text-gray-400">Stock movements will appear here once you create vouchers</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reorder">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Reorder Level Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Reorder Levels Set</h3>
                <p className="text-gray-600 dark:text-gray-400">Set reorder levels for stock items to get alerts</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
