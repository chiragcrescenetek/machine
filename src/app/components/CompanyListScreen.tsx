import { useState } from 'react';
import { Search, Plus, Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

export interface Company {
  id: string;
  name: string;
  contact?: string;
  address?: string;
}

interface CompanyListScreenProps {
  onCompanySelected: (company: Company) => void;
  onAddCompany: () => void;
  onBack: () => void;
}

export function CompanyListScreen({ onCompanySelected, onAddCompany, onBack }: CompanyListScreenProps) {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  // Sample companies
  const [companies] = useState<Company[]>([
    { id: '1', name: 'ABC Manufacturing', contact: '555-0101', address: '123 Main St' },
    { id: '2', name: 'XYZ Industries', contact: '555-0102', address: '456 Oak Ave' },
    { id: '3', name: 'Tech Solutions Ltd', contact: '555-0103', address: '789 Pine Rd' },
    { id: '4', name: 'Global Machinery Co', contact: '555-0104', address: '321 Elm St' },
    { id: '5', name: 'Premium Parts Inc', contact: '555-0105', address: '654 Maple Dr' }
  ]);

  const filteredCompanies = searchKeyword
    ? companies.filter(company =>
        company.name.toLowerCase().includes(searchKeyword.toLowerCase())
      )
    : companies;

  const handleSearchClick = () => {
    setShowSearch(!showSearch);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Company Management</h1>
          <Button onClick={onBack} variant="outline" size="sm">
            Back
          </Button>
        </div>

        <Card className="p-4 bg-teal-50 border-teal-200">
          <div className="flex items-center justify-center">
            <Building2 className="w-5 h-5 mr-2 text-teal-700" />
            <span className="font-medium text-teal-700">Company List Screen</span>
          </div>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handleSearchClick}
            className="w-full bg-green-100 hover:bg-green-200 text-green-900 border border-green-300"
          >
            <Search className="w-4 h-4 mr-2" />
            Search Company?
          </Button>

          {showSearch && (
            <Card className="p-4 bg-white">
              <Input
                type="text"
                placeholder="Enter search keyword..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full"
              />
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">Display Results:</p>
                <p className="text-xs text-gray-500">
                  {filteredCompanies.length} companies found
                </p>
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-gray-700">
              {showSearch ? 'Search Results' : 'All Companies'}
            </h3>
            <Button
              onClick={onAddCompany}
              size="sm"
              className="bg-green-100 hover:bg-green-200 text-green-900 border border-green-300"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add New
            </Button>
          </div>

          <div className="space-y-2">
            {filteredCompanies.map((company) => (
              <Card
                key={company.id}
                className="p-4 hover:bg-blue-50 cursor-pointer transition-colors border-blue-200"
                onClick={() => onCompanySelected(company)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{company.name}</h4>
                    {company.contact && (
                      <p className="text-sm text-gray-600">{company.contact}</p>
                    )}
                    {company.address && (
                      <p className="text-sm text-gray-500">{company.address}</p>
                    )}
                  </div>
                  <Building2 className="w-5 h-5 text-blue-500" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
