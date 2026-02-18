import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plus, Search, BookOpen } from 'lucide-react';

export function LedgerManagement() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const ledgerGroups = [
    'Cash-in-Hand',
    'Bank Accounts',
    'Sundry Debtors',
    'Sundry Creditors',
    'Sales Accounts',
    'Purchase Accounts',
    'Direct Expenses',
    'Indirect Expenses',
    'Direct Incomes',
    'Indirect Incomes',
    'Fixed Assets',
    'Current Assets',
    'Loans & Advances',
    'Capital Account',
  ];

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-white">Ledger Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Create and manage ledger accounts</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Ledger
        </Button>
      </div>

      <Tabs defaultValue="list">
        <TabsList className="mb-6 bg-white dark:bg-gray-800">
          <TabsTrigger value="list">Ledger List</TabsTrigger>
          <TabsTrigger value="groups">Ledger Groups</TabsTrigger>
          <TabsTrigger value="trial-balance">Trial Balance</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          {showCreateForm && (
            <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="dark:text-white">Create New Ledger</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Ledger Name</Label>
                    <Input placeholder="Enter ledger name" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Under Group</Label>
                    <Select>
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select group" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                        {ledgerGroups.map((group) => (
                          <SelectItem key={group} value={group.toLowerCase().replace(/\s+/g, '-')}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Opening Balance</Label>
                    <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Balance Type</Label>
                    <Select>
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                        <SelectItem value="debit">Debit</SelectItem>
                        <SelectItem value="credit">Credit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="dark:text-gray-300">Address</Label>
                    <textarea 
                      className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                      rows={3}
                      placeholder="Enter address (optional)"
                    ></textarea>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">GSTIN</Label>
                    <Input placeholder="Enter GSTIN (optional)" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Contact Number</Label>
                    <Input placeholder="Enter contact number (optional)" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button>Create Ledger</Button>
                  <Button variant="outline" onClick={() => setShowCreateForm(false)} className="dark:border-gray-600 dark:text-white">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="dark:text-white">All Ledgers</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search ledgers..." className="pl-9 w-64 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Ledgers Created</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Create your first ledger to start tracking accounts</p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Ledger
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="groups">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Ledger Groups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ledgerGroups.map((group) => (
                  <div key={group} className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-700 cursor-pointer transition-colors">
                    <h3 className="text-sm mb-2 dark:text-white">{group}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">0 ledgers</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trial-balance">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">Trial Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Data Available</h3>
                <p className="text-gray-600 dark:text-gray-400">Create ledgers and vouchers to generate trial balance</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
