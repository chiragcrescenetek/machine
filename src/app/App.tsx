import { useState } from 'react';
import { Play, LogOut } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen, SignupData } from './components/SignupScreen';
import { MachineScreen } from './components/MachineScreen';
import { CompanyListScreen } from './components/CompanyListScreen';
import { CompanyDetailScreen } from './components/CompanyDetailScreen';
import { ItemEntryScreen } from './components/ItemEntryScreen';
import { ItemDetailScreen } from './components/ItemDetailScreen';
import { ManageItemsScreen } from './components/ManageItemsScreen';

type Screen = 
  | 'login'
  | 'signup'
  | 'start'
  | 'machine'
  | 'companyList'
  | 'companyDetail'
  | 'addCompany'
  | 'manageItems'
  | 'addItem'
  | 'itemDetail';

interface Company {
  id: string;
  name: string;
  contact?: string;
  address?: string;
}

interface Item {
  id: string;
  type: string;
  companyName: string;
  price?: string;
  gauge?: string;
  address?: string;
  turns?: string;
  length?: string;
  pcsQty?: string;
  notes?: string;
  priceHistory?: PriceHistory[];
}

interface PriceHistory {
  id: string;
  oldPrice: number;
  newPrice: number;
  date: string;
}

interface User {
  email: string;
  fullName?: string;
  phone?: string;
  company?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedClient, setSelectedClient] = useState<string>('');
  const [selectedCompany, setSelectedCompany] = useState<Company | undefined>();
  const [selectedItem, setSelectedItem] = useState<Item | undefined>();
  const [items, setItems] = useState<Item[]>([]);

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true);
    setCurrentUser({ email });
    setCurrentScreen('start');
  };

  const handleSignup = (userData: SignupData) => {
    setIsAuthenticated(true);
    setCurrentUser({
      email: userData.email,
      fullName: userData.fullName,
      phone: userData.phone,
      company: userData.company
    });
    setCurrentScreen('start');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentScreen('login');
    setSelectedClient('');
    setSelectedCompany(undefined);
    setSelectedItem(undefined);
    setItems([]);
  };

  const handleGoToSignup = () => {
    setCurrentScreen('signup');
  };

  const handleGoToLogin = () => {
    setCurrentScreen('login');
  };

  const handleStart = () => {
    setCurrentScreen('machine');
  };

  const handleClientSelected = (clientName: string) => {
    setSelectedClient(clientName);
    setCurrentScreen('manageItems');
  };

  const handleGoToCompanyList = () => {
    setCurrentScreen('companyList');
  };

  const handleCompanySelected = (company: Company) => {
    setSelectedCompany(company);
    setCurrentScreen('companyDetail');
  };

  const handleAddCompany = () => {
    setSelectedCompany(undefined);
    setCurrentScreen('addCompany');
  };

  const handleCompanySaved = (company: Company) => {
    setSelectedCompany(company);
    setCurrentScreen('companyList');
  };

  const handleAddItem = () => {
    setCurrentScreen('addItem');
  };

  const handleItemSaved = (item: Item) => {
    setItems([...items, item]);
    setCurrentScreen('manageItems');
  };

  const handleItemClick = (item: Item) => {
    setSelectedItem(item);
    setCurrentScreen('itemDetail');
  };

  const handleUpdatePrice = (itemId: string, newPrice: number, priceHistory: PriceHistory[]) => {
    setItems(items.map(item => 
      item.id === itemId 
        ? { ...item, price: newPrice.toString(), priceHistory }
        : item
    ));
    
    if (selectedItem) {
      setSelectedItem({
        ...selectedItem,
        price: newPrice.toString(),
        priceHistory
      });
    }
  };

  const handleBackToMachine = () => {
    setCurrentScreen('machine');
  };

  const handleBackToCompanyList = () => {
    setCurrentScreen('companyList');
  };

  const handleBackToManageItems = () => {
    setCurrentScreen('manageItems');
  };

  const filteredItems = items.filter(item => item.companyName === selectedClient);

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === 'login' && (
        <LoginScreen onLogin={handleLogin} onGoToSignup={handleGoToSignup} />
      )}

      {currentScreen === 'signup' && (
        <SignupScreen onSignup={handleSignup} onGoToLogin={handleGoToLogin} />
      )}

      {currentScreen === 'start' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full space-y-6 text-center">
            {/* Logout button */}
            <div className="flex justify-end">
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-gray-900">Main System Flow</h1>
              <p className="text-gray-600">Business Management System</p>
              {currentUser && (
                <p className="text-sm text-teal-600">Welcome, {currentUser.fullName || currentUser.email}!</p>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Play className="w-10 h-10 text-green-700" />
              </div>

              <Button
                onClick={handleStart}
                className="w-full bg-green-500 hover:bg-green-600 text-white text-lg py-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <Play className="w-6 h-6 mr-2" />
                Start
              </Button>

              <div className="pt-4 space-y-2 text-sm text-gray-600">
                <p>• Client & Company Management</p>
                <p>• Machine & Item Entry</p>
                <p>• Price Update Tracking</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentScreen === 'machine' && (
        <MachineScreen
          onClientSelected={handleClientSelected}
          onGoToCompanyList={handleGoToCompanyList}
        />
      )}

      {currentScreen === 'companyList' && (
        <CompanyListScreen
          onCompanySelected={handleCompanySelected}
          onAddCompany={handleAddCompany}
          onBack={handleBackToMachine}
        />
      )}

      {(currentScreen === 'companyDetail' || currentScreen === 'addCompany') && (
        <CompanyDetailScreen
          company={selectedCompany}
          onSave={handleCompanySaved}
          onBack={handleBackToCompanyList}
        />
      )}

      {currentScreen === 'manageItems' && (
        <ManageItemsScreen
          companyName={selectedClient}
          items={filteredItems}
          onAddItem={handleAddItem}
          onItemClick={handleItemClick}
          onBack={handleBackToMachine}
        />
      )}

      {currentScreen === 'addItem' && (
        <ItemEntryScreen
          companyName={selectedClient}
          onSave={handleItemSaved}
          onBack={handleBackToManageItems}
        />
      )}

      {currentScreen === 'itemDetail' && selectedItem && (
        <ItemDetailScreen
          item={selectedItem}
          onUpdatePrice={handleUpdatePrice}
          onBack={handleBackToManageItems}
        />
      )}

      <Toaster position="top-center" />
    </div>
  );
}