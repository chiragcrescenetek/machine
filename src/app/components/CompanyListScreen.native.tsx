import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Search, Plus, Building2, ArrowLeft } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from './ui/utils';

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

  // Firestore companies state
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    const companiesRef = collection(db, 'companies');
    const q = query(companiesRef, orderBy('name'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const companiesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Company[];
      setCompanies(companiesData);
    });

    return () => unsubscribe();
  }, []);

  const filteredCompanies = searchKeyword
    ? companies.filter(company =>
        company.name.toLowerCase().includes(searchKeyword.toLowerCase())
      )
    : companies;

  const handleSearchClick = () => {
    setShowSearch(!showSearch);
    if (showSearch) setSearchKeyword('');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 p-4">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity 
            onPress={onBack} 
            className="mr-3 p-2 bg-white rounded-full border border-gray-200 shadow-sm"
          >
             <ArrowLeft size={20} color="#374151" />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-gray-900">Company Management</Text>
        </View>

        {/* Info Card */}
        <View className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-4 flex-row items-center justify-center">
          <Building2 size={20} color="#0f766e" className="mr-2" />
          <Text className="font-medium text-teal-700">Company List Screen</Text>
        </View>

        {/* Actions */}
        <View className="mb-4 space-y-3">
           <TouchableOpacity
              onPress={handleSearchClick}
              className="flex-row items-center justify-center p-3 rounded-lg bg-green-100 border border-green-300"
            >
              <Search size={18} color="#14532d" className="mr-2" />
              <Text className="font-medium text-green-900">Search Company?</Text>
           </TouchableOpacity>

           {showSearch && (
              <View className="bg-white p-4 rounded-xl shadow-sm">
                <Input
                  placeholder="Enter search keyword..."
                  value={searchKeyword}
                  onChangeText={setSearchKeyword}
                  className="w-full bg-white mb-2"
                />
                 <Text className="text-xs text-gray-500">
                  {filteredCompanies.length} companies found
                </Text>
              </View>
           )}
        </View>

        {/* List Header */}
        <View className="flex-row items-center justify-between mb-2">
            <Text className="font-medium text-gray-700">
               {showSearch ? 'Search Results' : 'All Companies'}
            </Text>
            <TouchableOpacity
              onPress={onAddCompany}
              className="flex-row items-center bg-green-100 border border-green-300 px-3 py-1.5 rounded-md"
            >
              <Plus size={16} color="#14532d" className="mr-1" />
              <Text className="text-sm font-medium text-green-900">Add New</Text>
            </TouchableOpacity>
        </View>

        {/* Company List */}
        <FlatList
          data={filteredCompanies}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onCompanySelected(item)}
              className="bg-white p-4 rounded-xl border border-blue-200 mb-2 shadow-sm flex-row items-start justify-between"
            >
                <View className="flex-1 mr-2">
                   <Text className="font-semibold text-gray-900 text-lg mb-1">{item.name}</Text>
                   {item.contact && (
                     <Text className="text-sm text-gray-600 mb-0.5">Test Contact: {item.contact}</Text>
                   )}
                   {item.address && (
                     <Text className="text-sm text-gray-500">{item.address}</Text>
                   )}
                </View>
                <Building2 size={20} color="#3b82f6" />
            </TouchableOpacity>
          )}
          ListEmptyComponent={() => (
             <View className="items-center py-8">
               <Text className="text-gray-500">No companies found</Text>
             </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
