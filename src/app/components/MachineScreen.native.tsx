import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, FlatList } from 'react-native';
import { Search, List, ArrowRight, Building2 } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from './ui/utils';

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
    setSearchQuery('');
  };

  const handleClientClick = (client: string) => {
    onClientSelected(client);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-6">Select Client</Text>

        {/* Search / Select Toggle */}
        <View className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <Text className="font-semibold text-gray-700 mb-3">Find Client By:</Text>

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={handleSearchClient}
              className={cn(
                "flex-1 flex-row items-center justify-center p-3 rounded-lg border",
                showSearchInput 
                  ? "bg-amber-100 border-amber-300" 
                  : "bg-gray-50 border-gray-200"
              )}
            >
              <Search size={18} color={showSearchInput ? "#78350f" : "#4b5563"} className="mr-2" />
              <Text className={cn("font-medium", showSearchInput ? "text-amber-900" : "text-gray-600")}>
                Search Name
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSelectFromList}
              className={cn(
                "flex-1 flex-row items-center justify-center p-3 rounded-lg border",
                !showSearchInput 
                  ? "bg-blue-100 border-blue-300" 
                  : "bg-gray-50 border-gray-200"
              )}
            >
              <List size={18} color={!showSearchInput ? "#1e3a8a" : "#4b5563"} className="mr-2" />
              <Text className={cn("font-medium", !showSearchInput ? "text-blue-900" : "text-gray-600")}>
                Select List
              </Text>
            </TouchableOpacity>
          </View>

          {showSearchInput && (
            <View className="mt-4">
              <Input
                placeholder="Enter client name..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                className="w-full bg-gray-50"
              />
            </View>
          )}
        </View>

        {/* Client List */}
        <View className="flex-1 bg-white rounded-xl shadow-sm p-4 mb-4">
          <Text className="font-semibold text-gray-700 mb-3">Available Clients</Text>
          
          <FlatList
            data={filteredClients}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleClientClick(item)}
                className="flex-row items-center justify-between p-4 mb-2 bg-blue-50/50 rounded-lg border border-blue-100"
              >
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-blue-100 items-center justify-center mr-3">
                    <Building2 size={16} color="#2563eb" />
                  </View>
                  <Text className="text-gray-900 font-medium">{item}</Text>
                </View>
                <ArrowRight size={16} color="#9ca3af" />
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View className="items-center py-8">
                <Text className="text-gray-500">No clients found</Text>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </View>

        <Button
          onPress={onGoToCompanyList}
          className="bg-indigo-600"
        >
          <Text className="text-white font-semibold">Go to Company List</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
