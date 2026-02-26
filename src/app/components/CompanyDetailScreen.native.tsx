import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { db } from '../../lib/firebase';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';
import { Save, ArrowLeft } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Company } from './CompanyListScreen'; // Native bundler picks .native.tsx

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

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Company name is required');
      return;
    }

    try {
      if (company?.id) {
        // Update existing
        await setDoc(doc(db, 'companies', company.id), {
          name: formData.name,
          contact: formData.contact,
          address: formData.address,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } else {
        // Add new
        await addDoc(collection(db, 'companies'), {
          name: formData.name,
          contact: formData.contact,
          address: formData.address,
          createdAt: new Date().toISOString()
        });
      }
      
      Alert.alert('Success', 'Company saved successfully');
      // Pass a dummy or partial company back just to trigger navigation, 
      // the list screen will update automatically via onSnapshot
      onSave({ ...formData, id: company?.id || 'new' } as Company);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to save company: ' + error.message);
    }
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
          <Text className="text-2xl font-bold text-gray-900">
             {company ? 'Company Detail' : 'Add New Company'}
          </Text>
        </View>

        <View className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
            {/* Name */}
            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">Company Name *</Text>
              <Input
                value={formData.name}
                onChangeText={(text: string) => setFormData({ ...formData, name: text })}
                placeholder="Enter company name"
                className="bg-gray-50 border-gray-200"
              />
            </View>

            {/* Contact */}
            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">Contact</Text>
               <Input
                value={formData.contact}
                onChangeText={(text: string) => setFormData({ ...formData, contact: text })}
                placeholder="Enter contact number"
                 className="bg-gray-50 border-gray-200"
              />
            </View>

            {/* Address */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-gray-700 mb-2">Address</Text>
               <Input
                value={formData.address}
                onChangeText={(text: string) => setFormData({ ...formData, address: text })}
                placeholder="Enter address"
                 className="bg-gray-50 border-gray-200"
              />
            </View>

            <Button onPress={handleSubmit} className="bg-blue-600 flex-row items-center justify-center">
               <Save size={18} color="white" className="mr-2" />
               <Text className="text-white font-semibold">Save Company</Text>
            </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
