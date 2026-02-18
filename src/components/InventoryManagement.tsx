import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plus, Package } from 'lucide-react';

export function InventoryManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const units = ['Pcs', 'Kg', 'Ltr', 'Mtr', 'Box', 'Dozen', 'Set'];

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-white">Inventory Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage stock items, categories, and units</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Stock Item
        </Button>
      </div>

      <Tabs defaultValue="items">
        <TabsList className="mb-6 bg-white dark:bg-gray-800">
          <TabsTrigger value="items">Stock Items</TabsTrigger>
          <TabsTrigger value="groups">Stock Groups</TabsTrigger>
          <TabsTrigger value="units">Units</TabsTrigger>
        </TabsList>

        <TabsContent value="items">
          {showCreateForm && (
            <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="dark:text-white">Create New Stock Item</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Item Code</Label>
                    <Input placeholder="Auto-generated" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Item Name</Label>
                    <Input placeholder="Enter item name" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Stock Group</Label>
                    <Select>
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select group" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                        <SelectItem value="raw">Raw Materials</SelectItem>
                        <SelectItem value="finished">Finished Goods</SelectItem>
                        <SelectItem value="wip">Work in Progress</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Unit of Measure</Label>
                    <Select>
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                        {units.map((unit) => (
                          <SelectItem key={unit} value={unit.toLowerCase()}>
                            {unit}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Opening Stock</Label>
                    <Input type="number" placeholder="0" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Rate per Unit</Label>
                    <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Reorder Level</Label>
                    <Input type="number" placeholder="0" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">HSN Code</Label>
                    <Input placeholder="Enter HSN code (optional)" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button>Create Item</Button>
                  <Button variant="outline" onClick={() => setShowCreateForm(false)} className="dark:border-gray-600 dark:text-white">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">All Stock Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Stock Items Created</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Create your first stock item to start managing inventory</p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Stock Item
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="groups">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Stock Groups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Stock Groups</h3>
                <p className="text-gray-600 dark:text-gray-400">Create stock items to organize them into groups</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="units">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="dark:text-white">Units of Measure</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Unit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {units.map((unit) => (
                  <div key={unit} className="p-4 border rounded-lg text-center dark:border-gray-700">
                    <p className="dark:text-white">{unit}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
