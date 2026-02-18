import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Receipt } from 'lucide-react';

export function GSTManagement() {
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6">
        <h1 className="text-gray-900 dark:text-white">GST Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage GST returns, reports, and compliance</p>
      </div>

      <Tabs defaultValue="gstr1">
        <TabsList className="mb-6 bg-white dark:bg-gray-800">
          <TabsTrigger value="gstr1">GSTR-1</TabsTrigger>
          <TabsTrigger value="gstr3b">GSTR-3B</TabsTrigger>
          <TabsTrigger value="hsn">HSN Summary</TabsTrigger>
          <TabsTrigger value="settings">GST Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="gstr1">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">GSTR-1 - Outward Supplies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No GST Data</h3>
                <p className="text-gray-600 dark:text-gray-400">Create sales invoices to generate GSTR-1 report</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gstr3b">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">GSTR-3B - Monthly Return</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Data Available</h3>
                <p className="text-gray-600 dark:text-gray-400">Create invoices to generate GSTR-3B summary</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hsn">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">HSN Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No HSN Data</h3>
                <p className="text-gray-600 dark:text-gray-400">Add HSN codes to stock items to generate summary</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">GST Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Company GSTIN</Label>
                    <Input placeholder="Enter GSTIN" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">GST Registration Date</Label>
                    <Input type="date" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">State</Label>
                    <Input placeholder="Enter state" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">State Code</Label>
                    <Input placeholder="Enter state code" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button>Save Settings</Button>
                  <Button variant="outline" className="dark:border-gray-600 dark:text-white">Reset</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
