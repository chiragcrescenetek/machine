import { useState } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner';

interface Company {
  id: string;
  name: string;
  contact?: string;
  address?: string;
}

interface CompanyDetailScreenProps {
  company?: Company;
  onSave: (company: Company) => void;
  onBack: () => void;
}

export function CompanyDetailScreen({ company, onSave, onBack }: CompanyDetailScreenProps) {
  const [formData, setFormData] = useState({
    name: company?.name || '',
    contact: company?.contact || '',
    address: company?.address || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Company name is required');
      return;
    }

    const savedCompany: Company = {
      id: company?.id || Date.now().toString(),
      name: formData.name,
      contact: formData.contact,
      address: formData.address
    };

    onSave(savedCompany);
    toast.success('Company saved successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            {company ? 'Company Detail' : 'Add New Company'}
          </h1>
          <Button onClick={onBack} variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Company Name *</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter company name"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="contact">Contact</Label>
              <Input
                id="contact"
                type="text"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="Enter contact number"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter address"
                className="mt-1"
              />
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Company
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
