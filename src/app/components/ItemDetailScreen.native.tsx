import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Edit, Save, Database, ArrowLeft, AlertCircle, Calendar } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Item } from './ManageItemsScreen'; // Native bundler picks .native.tsx

interface PriceHistory {
  id: string;
  oldPrice: number;
  newPrice: number;
  date: string;
}

interface ItemDetailScreenProps {
  item: Item;
  onUpdatePrice: (itemId: string, newPrice: number, priceHistory: PriceHistory[]) => void;
  onBack: () => void;
}

export function ItemDetailScreen({ item, onUpdatePrice, onBack }: ItemDetailScreenProps) {
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [newPrice, setNewPrice] = useState('');
  const [showError, setShowError] = useState(false);
  const [priceHistory, setPriceHistory] = useState<PriceHistory[]>(item.priceHistory || []);

  const handleEditPrice = () => {
    setIsEditingPrice(true);
    setNewPrice(item.price || '');
  };

  const validatePrice = (): boolean => {
    const price = parseFloat(newPrice);
    if (isNaN(price) || price < 0) {
      setShowError(true);
      Alert.alert('Error', 'Please enter a valid price');
      return false;
    }
    setShowError(false);
    return true;
  };

  const handleSavePrice = () => {
    if (!validatePrice()) {
      return;
    }

    const currentDate = new Date().toISOString();
    const oldPrice = parseFloat(item.price || '0');
    const price = parseFloat(newPrice);

    // Store old price in history
    const newHistoryEntry: PriceHistory = {
      id: Date.now().toString(),
      oldPrice: oldPrice,
      newPrice: price,
      date: currentDate
    };

    const updatedHistory = [...priceHistory, newHistoryEntry];
    setPriceHistory(updatedHistory);

    // Save to database (simulated)
    onUpdatePrice(item.id, price, updatedHistory);
    
    setIsEditingPrice(false);
    Alert.alert('Success', 'Price updated successfully');
  };

  const handleCancelEdit = () => {
    setIsEditingPrice(false);
    setNewPrice('');
    setShowError(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        
        {/* Header */}
        {/* Header */}
        <View className="p-4 bg-white border-b border-gray-200 mb-4 flex-row items-center">
            <TouchableOpacity 
                onPress={onBack} 
                className="mr-3 p-2 bg-white rounded-full border border-gray-200 shadow-sm"
            >
                <ArrowLeft size={20} color="#374151" />
            </TouchableOpacity>
            <View className="flex-1">
                <Text className="text-xl font-bold text-gray-900">Item Details</Text>
                <Text className="text-sm text-gray-600">{item.companyName}</Text>
            </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16 }}>
            {/* Price Info Card */}
            <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
                 <View className="flex-row items-center justify-between mb-4 pb-2 border-b border-gray-100">
                    <Text className="font-semibold text-gray-900">Price Information</Text>
                    {!isEditingPrice && (
                       <TouchableOpacity 
                         onPress={handleEditPrice}
                         className="bg-amber-100 px-3 py-1.5 rounded-lg flex-row items-center"
                       >
                         <Edit size={14} color="#78350f" className="mr-1" />
                         <Text className="text-xs font-bold text-amber-900">Edit Price</Text>
                       </TouchableOpacity>
                    )}
                 </View>

                 {isEditingPrice ? (
                     <View className="space-y-4">
                        <View className="bg-pink-50 p-3 rounded-lg border border-pink-100">
                             <Text className="text-sm font-medium text-gray-700 mb-1">Enter New Price</Text>
                             <Input
                                value={newPrice}
                                onChangeText={setNewPrice}
                                placeholder="Enter new price"
                                keyboardType="numeric"
                                className="bg-white"
                             />
                        </View>

                        <View className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                             <View className="flex-row items-center justify-between mb-2">
                                <Text className="text-sm font-bold text-blue-900">Save Item</Text>
                                <Database size={16} color="#2563eb" />
                             </View>
                             <Text className="text-xs text-blue-700 mb-1">• Store Old Price in History</Text>
                             <Text className="text-xs text-blue-700 mb-1">• Capture Current Date</Text>
                             <Text className="text-xs text-blue-700">• Save New Price</Text>
                        </View>

                        <View className="flex-row gap-3">
                             <Button onPress={handleSavePrice} className="flex-1 bg-green-600 flex-row items-center justify-center">
                                 <Save size={16} color="white" className="mr-2" />
                                 <Text className="text-white font-semibold">Save</Text>
                             </Button>
                             <Button onPress={handleCancelEdit} variant="outline" className="flex-1">
                                 <Text className="text-gray-700 font-medium">Cancel</Text>
                             </Button>
                        </View>
                     </View>
                 ) : (
                    <View className="space-y-3">
                       <View className="flex-row justify-between">
                            <View>
                                <Text className="text-sm text-gray-500">Current Price</Text>
                                <Text className="text-2xl font-bold text-gray-900">${parseFloat(item.price || '0').toFixed(2)}</Text>
                            </View>
                             {item.gauge && (
                                <View>
                                    <Text className="text-sm text-gray-500 text-right">Gauge</Text>
                                    <Text className="text-base font-medium text-gray-900 text-right">{item.gauge}</Text>
                                </View>
                            )}
                       </View>
                       
                       {item.address && (
                           <View>
                               <Text className="text-sm text-gray-500">Address</Text>
                               <Text className="text-base font-medium text-gray-900">{item.address}</Text>
                           </View>
                       )}

                        {item.notes && (
                           <View className="pt-2 border-t border-gray-100">
                               <Text className="text-sm text-gray-500">Notes</Text>
                               <Text className="text-sm text-gray-800 mt-1">{item.notes}</Text>
                           </View>
                       )}
                    </View>
                 )}
            </View>

            {/* Price History */}
            {priceHistory.length > 0 && (
                <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <Text className="font-semibold text-gray-900 mb-3 flex-row items-center">
                        Price History
                    </Text>
                    {priceHistory.map((history, idx) => (
                        <View key={history.id || idx} className="bg-blue-50 p-3 rounded-lg border border-blue-100 mb-2">
                             <View className="flex-row justify-between mb-1">
                                <Text className="text-sm font-bold text-blue-900">
                                    ${history.oldPrice.toFixed(2)} → ${history.newPrice.toFixed(2)}
                                </Text>
                                <Text className="text-xs text-blue-700">
                                    {new Date(history.date).toLocaleDateString()}
                                </Text>
                             </View>
                             <Text className="text-xs text-blue-600">
                                {new Date(history.date).toLocaleTimeString()}
                             </Text>
                        </View>
                    ))}
                </View>
            )}

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
