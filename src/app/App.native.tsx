import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, Alert, BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LoginScreen } from './components/LoginScreen'; // Native bundler picks .native.tsx
import { SignupScreen, SignupData } from './components/SignupScreen'; // Native bundler picks .native.tsx
import { MachineScreen } from './components/MachineScreen'; // Native bundler picks .native.tsx
import { CompanyListScreen, Company } from './components/CompanyListScreen'; // Native bundler picks .native.tsx
import { CompanyDetailScreen } from './components/CompanyDetailScreen'; // Native bundler picks .native.tsx
import { ManageItemsScreen, Item } from './components/ManageItemsScreen'; // Native bundler picks .native.tsx
import { ItemEntryScreen } from './components/ItemEntryScreen'; // Native bundler picks .native.tsx
import { ItemDetailScreen } from './components/ItemDetailScreen'; // Native bundler picks .native.tsx

type Screen = 'login' | 'signup' | 'machine' | 'companyList' | 'companyDetail' | 'manageItems' | 'itemEntry' | 'itemDetail' | 'start';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | undefined>(undefined);
  const [selectedItem, setSelectedItem] = useState<Item | undefined>(undefined);
  
  // Handle Hardware Back Button
  useEffect(() => {
    const backAction = () => {
      switch (currentScreen) {
        case 'signup':
          setCurrentScreen('login');
          return true;
        case 'machine':
          // If authenticated, maybe logout or minimize? For now, let's confirm exit or logout
          Alert.alert('Hold on!', 'Are you sure you want to logout?', [
            { text: 'Cancel', onPress: () => null, style: 'cancel' },
            { text: 'YES', onPress: () => handleLogout() }
          ]);
          return true;
        case 'companyList':
          setCurrentScreen('machine');
          return true;
        case 'companyDetail':
          setCurrentScreen('companyList');
          return true;
        case 'manageItems':
          setCurrentScreen('companyList');
          return true;
        case 'itemEntry':
          setCurrentScreen('manageItems');
          return true;
        case 'itemDetail':
          setCurrentScreen('manageItems');
          return true;
        case 'login':
          return false; // Exit app
        default:
          return false;
      }
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [currentScreen]);

  const handleLogin = (email: string, password: string) => {
    // Mock login logic - In real app, use Firebase Auth
    console.log('Login with:', email, password);
    setUserEmail(email);
    setIsAuthenticated(true);
    setCurrentScreen('machine'); 
  };

  const handleSignup = (data: SignupData) => {
    console.log('Signup with:', data);
    setUserEmail(data.email);
    setIsAuthenticated(true);
    setCurrentScreen('machine'); 
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setSelectedClient('');
    setCurrentScreen('login');
  };

  const handleClientSelected = (clientName: string) => {
    console.log('Selected client:', clientName);
    setSelectedClient(clientName);
    setCurrentScreen('companyList'); 
  };

  const handleCompanySelected = (company: Company) => {
    setSelectedCompany(company);
    setCurrentScreen('manageItems');
  };

  const handleAddCompany = () => {
    setSelectedCompany(undefined); 
    setCurrentScreen('companyDetail');
  };

  const handleSaveCompany = (company: Company) => {
    // Navigation only, data saved in screen
    setCurrentScreen('companyList');
  };

  const handleAddItem = () => {
      setCurrentScreen('itemEntry');
  };

  const handleItemClick = (item: Item) => {
      setSelectedItem(item);
      setCurrentScreen('itemDetail');
  };

  const handleSaveItem = (item: any) => {
      // Navigation only, data saved in screen
      setCurrentScreen('manageItems');
  };

  const handleUpdatePrice = (itemId: string, newPrice: number, history: any[]) => {
      // Navigation only (or refresh), data saved in screen
      // For now just stay/nav back
      setCurrentScreen('manageItems');
  };


  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-white">
        {currentScreen === 'login' && (
          <LoginScreen 
            onLogin={handleLogin} 
            onGoToSignup={() => setCurrentScreen('signup')} 
          />
        )}

        {currentScreen === 'signup' && (
          <SignupScreen 
            onSignup={handleSignup} 
            onGoToLogin={() => setCurrentScreen('login')} 
          />
        )}

        {currentScreen === 'machine' && (
          <MachineScreen 
            onClientSelected={handleClientSelected}
            onGoToCompanyList={() => setCurrentScreen('companyList')}
          />
        )}

        {currentScreen === 'companyList' && (
          <CompanyListScreen
            onCompanySelected={handleCompanySelected}
            onAddCompany={handleAddCompany}
            onBack={() => setCurrentScreen('machine')}
          />
        )}

        {currentScreen === 'companyDetail' && (
          <CompanyDetailScreen
            company={selectedCompany}
            onSave={handleSaveCompany}
            onBack={() => setCurrentScreen('companyList')}
          />
        )}

        {currentScreen === 'manageItems' && selectedCompany && (
            <ManageItemsScreen
            companyName={selectedCompany.name}
            // items prop removed, fetched internally
            onAddItem={handleAddItem}
            onItemClick={handleItemClick}
            onBack={() => setCurrentScreen('companyList')} items={[]}            />
        )}

        {currentScreen === 'itemEntry' && selectedCompany && (
            <ItemEntryScreen
                companyName={selectedCompany.name}
                onSave={handleSaveItem}
                onBack={() => setCurrentScreen('manageItems')}
            />
        )}

        {currentScreen === 'itemDetail' && selectedItem && (
            <ItemDetailScreen
                item={selectedItem}
                onUpdatePrice={handleUpdatePrice}
                onBack={() => setCurrentScreen('manageItems')}
            />
        )}

        {currentScreen === 'start' && (
            // Fallback
          <SafeAreaView className="flex-1 items-center justify-center bg-gray-50">
             <Text>Dashboard</Text>
          </SafeAreaView>
        )}

        <StatusBar style="auto" />
      </View>
    </SafeAreaProvider>
  );
}
