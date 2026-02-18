import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useCompany } from './CompanyContext';
import { Building2, Plus, Trash2, Edit, Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function CompanyManagement() {
  const { companies, activeCompany, createCompany, switchCompany, deleteCompany, updateCompany } = useCompany();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCompany, setEditingCompany] = useState<string | null>(null);
  
  // Form state for creating
  const [newCompany, setNewCompany] = useState({
    name: '',
    industry: '',
    financialYear: '2025-26',
    address: '',
    gstin: '',
  });

  // Form state for editing
  const [editForm, setEditForm] = useState({
    name: '',
    industry: '',
    financialYear: '',
    address: '',
    gstin: '',
  });

  const handleCreateCompany = () => {
    if (!newCompany.name) {
      alert('Company name is required');
      return;
    }

    createCompany(newCompany);
    setNewCompany({
      name: '',
      industry: '',
      financialYear: '2025-26',
      address: '',
      gstin: '',
    });
    setShowCreateForm(false);
  };

  const handleDeleteCompany = (companyId: string) => {
    if (confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
      deleteCompany(companyId);
    }
  };

  const startEditing = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    if (company) {
      setEditForm({
        name: company.name,
        industry: company.industry,
        financialYear: company.financialYear,
        address: company.address,
        gstin: company.gstin,
      });
      setEditingCompany(companyId);
    }
  };

  const saveEdit = (companyId: string) => {
    updateCompany(companyId, editForm);
    setEditingCompany(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl dark:text-white">Company Management</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Create and manage multiple companies
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Company
        </Button>
      </div>

      {/* Create Company Form */}
      {showCreateForm && (
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="dark:text-white">Create New Company</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Company Name *</Label>
                <Input
                  placeholder="Enter company name"
                  value={newCompany.name}
                  onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Industry</Label>
                <Select
                  value={newCompany.industry}
                  onValueChange={(value) => setNewCompany({ ...newCompany, industry: value })}
                >
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Trading">Trading</SelectItem>
                    <SelectItem value="Services">Services</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem>
                    <SelectItem value="IT">IT & Software</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Financial Year</Label>
                <Input
                  placeholder="e.g., 2025-26"
                  value={newCompany.financialYear}
                  onChange={(e) => setNewCompany({ ...newCompany, financialYear: e.target.value })}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="dark:text-gray-300">GSTIN</Label>
                <Input
                  placeholder="Enter GSTIN (optional)"
                  value={newCompany.gstin}
                  onChange={(e) => setNewCompany({ ...newCompany, gstin: e.target.value })}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="dark:text-gray-300">Address</Label>
                <textarea
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  rows={3}
                  placeholder="Enter company address (optional)"
                  value={newCompany.address}
                  onChange={(e) => setNewCompany({ ...newCompany, address: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={handleCreateCompany}>Create Company</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)} className="dark:border-gray-600 dark:text-white">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Companies List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.length === 0 ? (
          <Card className="md:col-span-2 lg:col-span-3 dark:bg-gray-800 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="text-center">
                <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 dark:text-white">No Companies Created</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Create your first company to get started
                </p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Company
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          companies.map((company) => (
            <Card 
              key={company.id} 
              className={`dark:bg-gray-800 dark:border-gray-700 ${
                activeCompany?.id === company.id 
                  ? 'ring-2 ring-blue-600 dark:ring-blue-500' 
                  : ''
              }`}
            >
              <CardContent className="pt-6">
                {editingCompany === company.id ? (
                  <div className="space-y-4">
                    <Input
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <Select
                      value={editForm.industry}
                      onValueChange={(value) => setEditForm({ ...editForm, industry: value })}
                    >
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                        <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="Trading">Trading</SelectItem>
                        <SelectItem value="Services">Services</SelectItem>
                        <SelectItem value="Retail">Retail</SelectItem>
                        <SelectItem value="IT">IT & Software</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => saveEdit(company.id)}>
                        <Check className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setEditingCompany(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
                        <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      {activeCompany?.id === company.id && (
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="mb-1 dark:text-white">{company.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {company.industry || 'Industry not specified'}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      FY: {company.financialYear}
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {activeCompany?.id !== company.id && (
                        <Button
                          size="sm"
                          onClick={() => switchCompany(company.id)}
                          className="flex-1"
                        >
                          Switch
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEditing(company.id)}
                        className="dark:border-gray-600 dark:text-white"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteCompany(company.id)}
                        className="dark:border-gray-600 dark:text-red-600 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
