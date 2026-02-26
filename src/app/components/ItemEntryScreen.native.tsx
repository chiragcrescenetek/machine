import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { db } from '../../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Save, ArrowLeft } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from './ui/utils';

interface ItemEntryScreenProps {
  companyName: string;
  onSave: (item: any) => void;
  onBack: () => void;
}

export function ItemEntryScreen({ companyName, onSave, onBack }: ItemEntryScreenProps) {
  const [activeTab, setActiveTab] = useState<'machine' | 'item'>('machine');
  
  const [machineData, setMachineData] = useState({
    gauge: '',
    address: '',
    turns: '',
    length: '',
    price: '',
    pcsQty: '',
    itemLength: ''
  });

  const [itemData, setItemData] = useState({
    gauge: '',
    gear: '',
    bGear: '',
    od: '',
    turn: '',
    length: ''
  });

  const [notes, setNotes] = useState('');

  const handleMachineSubmit = async () => {
    try {
      await addDoc(collection(db, 'items'), {
        type: 'machine',
        companyName,
        ...machineData,
        notes,
        createdAt: new Date().toISOString()
      });
      console.log('Machine saved');
      Alert.alert('Success', 'Machine details saved successfully');
      onSave({} as any); // Trigger navigation back
    } catch (e: any) {
      Alert.alert('Error', 'Failed to save machine: ' + e.message);
    }
  };

  const handleItemSubmit = async () => {
    try {
      await addDoc(collection(db, 'items'), {
        type: 'item',
        companyName,
        ...itemData,
        notes,
        createdAt: new Date().toISOString()
      });
      console.log('Item saved');
      Alert.alert('Success', 'Item added successfully');
      onSave({} as any); // Trigger navigation back
    } catch (e: any) {
      Alert.alert('Error', 'Failed to save item: ' + e.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        
        {/* Header */}
         <View className="p-4 bg-white border-b border-gray-200">
            <View className="flex-row items-center mb-4">
                <TouchableOpacity 
                    onPress={onBack} 
                    className="mr-3 p-2 bg-white rounded-full border border-gray-200 shadow-sm"
                >
                    <ArrowLeft size={20} color="#374151" />
                </TouchableOpacity>
                <View className="flex-1">
                    <Text className="text-xl font-bold text-gray-900">Add Item / Machine</Text>
                    <Text className="text-sm text-gray-600">{companyName}</Text>
                </View>
            </View>

            {/* Tabs */}
            <View className="flex-row bg-gray-100 p-1 rounded-xl mt-4">
                <TouchableOpacity 
                    className={cn(
                        "flex-1 items-center py-2 rounded-lg",
                        activeTab === 'machine' ? "bg-white shadow-sm" : ""
                    )}
                    onPress={() => setActiveTab('machine')}
                >
                    <Text className={cn(
                        "font-medium",
                        activeTab === 'machine' ? "text-gray-900" : "text-gray-500"
                    )}>Machine Details</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                     className={cn(
                        "flex-1 items-center py-2 rounded-lg",
                        activeTab === 'item' ? "bg-white shadow-sm" : ""
                    )}
                    onPress={() => setActiveTab('item')}
                >
                    <Text className={cn(
                        "font-medium",
                        activeTab === 'item' ? "text-gray-900" : "text-gray-500"
                    )}>Add Item</Text>
                </TouchableOpacity>
            </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16 }}>
             {activeTab === 'machine' ? (
                <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
                    <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Gauge</Text>
                            <Input
                                value={machineData.gauge}
                                onChangeText={(t) => setMachineData({...machineData, gauge: t})}
                                placeholder="Gauge"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Address</Text>
                            <Input
                                value={machineData.address}
                                onChangeText={(t) => setMachineData({...machineData, address: t})}
                                placeholder="Address"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>

                    <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Turns</Text>
                            <Input
                                value={machineData.turns}
                                onChangeText={(t) => setMachineData({...machineData, turns: t})}
                                placeholder="Turns"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Length</Text>
                            <Input
                                value={machineData.length}
                                onChangeText={(t) => setMachineData({...machineData, length: t})}
                                placeholder="Length"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>
                    
                    <View className="flex-row gap-4">
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Price</Text>
                            <Input
                                value={machineData.price}
                                onChangeText={(t) => setMachineData({...machineData, price: t})}
                                placeholder="Price"
                                keyboardType="numeric"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">PCS / Qty</Text>
                            <Input
                                value={machineData.pcsQty}
                                onChangeText={(t) => setMachineData({...machineData, pcsQty: t})}
                                placeholder="PCS / Qty"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>

                    <View>
                        <Text className="text-sm font-semibold text-gray-700 mb-2">Notes</Text>
                        <Input
                             value={notes}
                             onChangeText={setNotes}
                             placeholder="Enter notes..."
                             className="bg-green-50 border-green-100 h-20"
                             multiline
                             textAlignVertical="top"
                        />
                    </View>

                    <Button onPress={handleMachineSubmit} className="bg-teal-600 mt-2">
                        <Save size={18} color="white" className="mr-2" />
                        <Text className="text-white font-semibold">Save Machine Details</Text>
                    </Button>
                </View>
             ) : (
                <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
                    <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Gauge</Text>
                            <Input
                                value={itemData.gauge}
                                onChangeText={(t) => setItemData({...itemData, gauge: t})}
                                placeholder="Gauge"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">A Gear</Text>
                            <Input
                                value={itemData.gear}
                                onChangeText={(t) => setItemData({...itemData, gear: t})}
                                placeholder="A Gear"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>
                    
                    <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">B-Gear</Text>
                            <Input
                                value={itemData.bGear}
                                onChangeText={(t) => setItemData({...itemData, bGear: t})}
                                placeholder="B-Gear"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">OD</Text>
                            <Input
                                value={itemData.od}
                                onChangeText={(t) => setItemData({...itemData, od: t})}
                                placeholder="OD"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>

                     <View className="flex-row gap-4">
                        <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Turn</Text>
                            <Input
                                value={itemData.turn}
                                onChangeText={(t) => setItemData({...itemData, turn: t})}
                                placeholder="Turn"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                         <View className="flex-1">
                            <Text className="text-sm font-semibold text-gray-700 mb-2">Length</Text>
                            <Input
                                value={itemData.length}
                                onChangeText={(t) => setItemData({...itemData, length: t})}
                                placeholder="Length"
                                className="bg-amber-50 border-amber-100"
                            />
                        </View>
                    </View>

                     <View>
                        <Text className="text-sm font-semibold text-gray-700 mb-2">Notes</Text>
                        <Input
                             value={notes}
                             onChangeText={setNotes}
                             placeholder="Enter notes..."
                             className="bg-green-50 border-green-100 h-20"
                             multiline
                             textAlignVertical="top"
                        />
                    </View>

                    <Button onPress={handleItemSubmit} className="bg-teal-600 mt-2">
                        <Save size={18} color="white" className="mr-2" />
                        <Text className="text-white font-semibold">Add Item</Text>
                    </Button>
                </View>
             )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
