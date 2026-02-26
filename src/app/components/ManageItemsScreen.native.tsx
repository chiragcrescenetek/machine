import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { db } from '../../lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { Plus, ArrowLeft, Package, DollarSign, Building2 } from 'lucide-react-native';
import { Button } from './ui/button';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface Item {
  id: string;
  type: string;
  companyName: string;
  price?: string;
  gauge?: string;
  address?: string;
  turns?: string;
  length?: string;
  pcsQty?: string;
  itemLength?: string;
  gear?: string;
  bGear?: string;
  od?: string;
  turn?: string;
  notes?: string;
  priceHistory?: any[];
}

interface ManageItemsScreenProps {
  companyName: string;
  items?: Item[];
  onAddItem: () => void;
  onItemClick: (item: Item) => void;
  onBack: () => void;
}

export function ManageItemsScreen({ 
  companyName, 
  // items, // items are now fetched internally
  onAddItem, 
  onItemClick,
  onBack 
}: ManageItemsScreenProps) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'items'), where('companyName', '==', companyName));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const itemsData = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      })) as Item[];
      setItems(itemsData);
    });
    return () => unsubscribe();
  }, [companyName]);
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 p-4">
        {/* Header */}
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity 
            onPress={onBack} 
            className="mr-3 p-2 bg-white rounded-full border border-gray-200 shadow-sm"
          >
             <ArrowLeft size={20} color="#374151" />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-xl font-bold text-gray-900">Manage Items</Text>
            <Text className="text-sm text-gray-500" numberOfLines={1}>{companyName}</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onAddItem}
          className="bg-teal-600 mb-6 flex-row items-center justify-center p-4 rounded-xl shadow-md active:bg-teal-700"
        >
          <Plus size={24} color="white" className="mr-2" />
          <Text className="text-white font-bold text-lg">Add New Item / Machine</Text>
        </TouchableOpacity>

        <View className="flex-1">
          <Text className="font-semibold text-gray-700 mb-3">Items & Machines</Text>
          
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={() => (
              <View className="items-center justify-center py-10 bg-white rounded-xl border-dashed border-2 border-gray-200">
                <Package size={48} color="#d1d5db" className="mb-3" />
                <Text className="text-gray-500 font-medium">No items added yet</Text>
                <Text className="text-sm text-gray-400 mt-1">Tap the button above to add</Text>
              </View>
            )}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => onItemClick(item)}
                className="bg-white p-4 rounded-xl border border-blue-100 mb-3 shadow-sm"
              >
                <View className="flex-row items-start justify-between">
                  <View className="flex-1">
                     <View className="flex-row items-center gap-2 mb-2">
                        <Package size={14} color="#2563eb" />
                        <Text className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                          {item.type}
                        </Text>
                      </View>
                      
                      {item.gauge ? (
                        <Text className="text-gray-700 mb-1">
                          <Text className="font-medium">Gauge:</Text> {item.gauge}
                        </Text>
                      ) : null}
                      
                      {item.address ? (
                        <Text className="text-gray-600 mb-1">
                          <Text className="font-medium">Address:</Text> {item.address}
                        </Text>
                      ) : null}

                      {item.price ? (
                        <View className="flex-row items-center mt-2 bg-green-50 self-start px-2 py-1 rounded-md">
                          <DollarSign size={14} color="#15803d" />
                          <Text className="font-semibold text-green-700 ml-1">
                            ${parseFloat(item.price).toFixed(2)}
                          </Text>
                        </View>
                      ) : null}

                      {item.notes ? (
                        <Text className="text-xs text-gray-500 mt-2" numberOfLines={2}>
                          {item.notes}
                        </Text>
                      ) : null}
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
