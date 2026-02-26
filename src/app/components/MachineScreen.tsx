import { useState } from 'react';
import { Search, List, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

interface MachineScreenProps {
  onClientSelected: (clientName: string) => void;
  onGoToCompanyList: () => void;
}

export function MachineScreen({ onClientSelected, onGoToCompanyList }: MachineScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);

  // Sample clients for demonstration
  const clients = [
    'ABC Manufacturing',
    'XYZ Industries',
    'Tech Solutions Ltd',
    'Global Machinery Co',
    'Premium Parts Inc'
  ];

  const filteredClients = clients.filter(client =>
    client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchClient = () => {
    setShowSearchInput(true);
  };

  const handleSelectFromList = () => {
    // Show full client list
    setShowSearchInput(false);
  };

  const handleClientClick = (client: string) => {
    onClientSelected(client);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-4">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Machine Screen</h1>

        <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
          <h2 className="font-medium text-gray-700">Search Client?</h2>

          <div className="flex gap-3">
            <Button
              onClick={handleSearchClient}
              className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300"
            >
              <Search className="w-4 h-4 mr-2" />
              Enter Client Name
            </Button>

            <Button
              onClick={handleSelectFromList}
              className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-300"
            >
              <List className="w-4 h-4 mr-2" />
              Select from List
            </Button>
          </div>

          {showSearchInput && (
            <div className="space-y-3 pt-2">
              <Input
                type="text"
                placeholder="Enter client name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
          )}
        </div>

        <Card className="p-4">
          <h3 className="font-medium text-gray-700 mb-3">Select Client</h3>
          <div className="space-y-2">
            {filteredClients.length > 0 ? (
              filteredClients.map((client) => (
                <button
                  key={client}
                  onClick={() => handleClientClick(client)}
                  className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
                >
                  {client}
                </button>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No clients found</p>
            )}
          </div>
        </Card>

        <Button
          onClick={onGoToCompanyList}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white"
        >
          Go to Company List
        </Button>
      </div>
    </div>
  );
}
