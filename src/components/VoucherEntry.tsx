import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Trash2, Save, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function VoucherEntry() {
  const [voucherType, setVoucherType] = useState('sales');
  const [items, setItems] = useState([{ id: 1, item: '', quantity: '', rate: '', amount: '' }]);

  const addItem = () => {
    setItems([...items, { id: items.length + 1, item: '', quantity: '', rate: '', amount: '' }]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-6">
        <h1 className="text-gray-900 dark:text-white">Voucher Entry</h1>
        <p className="text-gray-600 dark:text-gray-400">Create and manage accounting vouchers</p>
      </div>

      <Tabs value={voucherType} onValueChange={setVoucherType}>
        <TabsList className="mb-6 bg-white dark:bg-gray-800">
          <TabsTrigger value="sales">Sales Invoice</TabsTrigger>
          <TabsTrigger value="purchase">Purchase Invoice</TabsTrigger>
          <TabsTrigger value="payment">Payment</TabsTrigger>
          <TabsTrigger value="receipt">Receipt</TabsTrigger>
          <TabsTrigger value="journal">Journal</TabsTrigger>
          <TabsTrigger value="contra">Contra</TabsTrigger>
        </TabsList>

        <TabsContent value={voucherType}>
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="dark:text-white">
                {voucherType === 'sales' && 'Sales Invoice'}
                {voucherType === 'purchase' && 'Purchase Invoice'}
                {voucherType === 'payment' && 'Payment Voucher'}
                {voucherType === 'receipt' && 'Receipt Voucher'}
                {voucherType === 'journal' && 'Journal Voucher'}
                {voucherType === 'contra' && 'Contra Voucher'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Voucher No.</Label>
                  <Input placeholder="Auto-generated" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Date</Label>
                  <Input type="date" defaultValue="2025-11-13" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Party Name</Label>
                  <Input placeholder="Select or enter party" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Reference No.</Label>
                  <Input placeholder="Optional" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
              </div>

              {(voucherType === 'sales' || voucherType === 'purchase') && (
                <>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm dark:text-white">Item Details</h3>
                      <Button onClick={addItem} size="sm" variant="outline" className="dark:border-gray-600 dark:text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Item
                      </Button>
                    </div>
                    <div className="border rounded-lg overflow-hidden dark:border-gray-700">
                      <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                          <tr>
                            <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Item Name</th>
                            <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Quantity</th>
                            <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Rate</th>
                            <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Amount</th>
                            <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Action</th>
                          </tr>
                        </thead>
                        <tbody className="dark:bg-gray-800">
                          {items.map((item) => (
                            <tr key={item.id} className="border-t dark:border-gray-700">
                              <td className="px-4 py-2">
                                <Input placeholder="Select or enter item" className="h-8 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                              </td>
                              <td className="px-4 py-2">
                                <Input type="number" placeholder="0" className="h-8 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                              </td>
                              <td className="px-4 py-2">
                                <Input type="number" placeholder="0.00" className="h-8 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                              </td>
                              <td className="px-4 py-2">
                                <Input type="number" placeholder="0.00" className="h-8 dark:bg-gray-700 dark:border-gray-600 dark:text-white" disabled />
                              </td>
                              <td className="px-4 py-2">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => removeItem(item.id)}
                                  disabled={items.length === 1}
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="dark:text-gray-300">Narration</Label>
                      <textarea 
                        className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                        rows={4}
                        placeholder="Enter narration..."
                      ></textarea>
                    </div>
                    <div className="space-y-3 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex justify-between dark:text-gray-300">
                        <span>Subtotal:</span>
                        <span>₹0.00</span>
                      </div>
                      <div className="flex justify-between items-center dark:text-gray-300">
                        <span>CGST (9%):</span>
                        <span>₹0.00</span>
                      </div>
                      <div className="flex justify-between items-center dark:text-gray-300">
                        <span>SGST (9%):</span>
                        <span>₹0.00</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between dark:text-white dark:border-gray-600">
                        <span>Total Amount:</span>
                        <span>₹0.00</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {(voucherType === 'payment' || voucherType === 'receipt' || voucherType === 'contra') && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="dark:text-gray-300">Amount</Label>
                      <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                    </div>
                    <div className="space-y-2">
                      <Label className="dark:text-gray-300">Payment Method</Label>
                      <Select>
                        <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                          <SelectItem value="cash">Cash</SelectItem>
                          <SelectItem value="bank">Bank Transfer</SelectItem>
                          <SelectItem value="cheque">Cheque</SelectItem>
                          <SelectItem value="upi">UPI</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Narration</Label>
                    <textarea 
                      className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                      rows={4}
                      placeholder="Enter narration..."
                    ></textarea>
                  </div>
                </div>
              )}

              {voucherType === 'journal' && (
                <div className="space-y-4">
                  <div className="border rounded-lg overflow-hidden dark:border-gray-700">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Particulars</th>
                          <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Debit</th>
                          <th className="px-4 py-2 text-left text-sm dark:text-gray-300">Credit</th>
                        </tr>
                      </thead>
                      <tbody className="dark:bg-gray-800">
                        <tr className="border-t dark:border-gray-700">
                          <td className="px-4 py-2">
                            <Input placeholder="Select ledger" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                          <td className="px-4 py-2">
                            <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                          <td className="px-4 py-2">
                            <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                        </tr>
                        <tr className="border-t dark:border-gray-700">
                          <td className="px-4 py-2">
                            <Input placeholder="Select ledger" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                          <td className="px-4 py-2">
                            <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                          <td className="px-4 py-2">
                            <Input type="number" placeholder="0.00" className="dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                          </td>
                        </tr>
                      </tbody>
                      <tfoot className="bg-gray-50 dark:bg-gray-700 border-t-2 dark:border-gray-600">
                        <tr>
                          <td className="px-4 py-2 dark:text-gray-300">Total</td>
                          <td className="px-4 py-2 dark:text-gray-300">₹0.00</td>
                          <td className="px-4 py-2 dark:text-gray-300">₹0.00</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <div className="space-y-2">
                    <Label className="dark:text-gray-300">Narration</Label>
                    <textarea 
                      className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" 
                      rows={4}
                      placeholder="Enter narration..."
                    ></textarea>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" className="dark:border-gray-600 dark:text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button variant="outline" className="dark:border-gray-600 dark:text-white">Clear</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}