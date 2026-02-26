import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, Platform } from 'react-native';
import { LogIn, Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from './ui/utils';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onGoToSignup: () => void;
}

export function LoginScreen({ onLogin, onGoToSignup }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isFocused, setIsFocused] = useState({ email: false, password: false });

  const validateForm = () => {
    const newErrors = { email: '', password: '' };
    let isValid = true;

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Alert.alert('Success', 'Login successful!');
      onLogin(email, password);
    } else {
      Alert.alert('Error', 'Please fix the errors');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <LinearGradient
        colors={['#eef2ff', '#f5f3ff', '#fdf2f8']} // indigo-50, purple-50, pink-50
        className="absolute inset-0"
      />
      
      {/* Background blobs simplified as circles */}
      <View className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-purple-300 opacity-30" />
      <View className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-indigo-300 opacity-30" />

      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
            
            {/* Header branding */}
            <View className="items-center mb-8">
               <View className="flex-row items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm mb-6 border border-white/20">
                  <Sparkles size={16} color="#9333ea" />
                  <Text className="text-sm font-semibold text-purple-600">Business Management Pro</Text>
               </View>
               
               {/* Icon */}
               <View className="w-16 h-16 rounded-2xl items-center justify-center mb-4 shadow-md overflow-hidden bg-white">
                  <LinearGradient colors={['#6366f1', '#a855f7', '#ec4899']} className="absolute inset-0" />
                  <LogIn size={32} color="white" />
               </View>
               
               <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome Back</Text>
               <Text className="text-gray-600 text-center">Sign in to continue to your account</Text>
            </View>

            {/* Login Card */}
            <View className="bg-white/80 rounded-3xl p-6 shadow-lg border border-white/40">
                
                {/* Email Field */}
                <View className="mb-4">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Email Address</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <Mail size={20} color={isFocused.email ? '#9333ea' : '#9ca3af'} />
                    </View>
                    <Input
                      value={email}
                      onChangeText={setEmail}
                      onFocus={() => setIsFocused({ ...isFocused, email: true })}
                      onBlur={() => setIsFocused({ ...isFocused, email: false })}
                      placeholder="you@example.com"
                      autoCapitalize="none"
                      keyboardType="email-address"
                      className={cn(
                        "pl-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.email 
                          ? 'border-red-500' 
                          : isFocused.email ? 'border-purple-500' : 'border-gray-200'
                      )}
                    />
                  </View>
                  {errors.email ? (
                    <Text className="text-sm text-red-600 mt-1">{errors.email}</Text>
                  ) : null}
                </View>

                {/* Password Field */}
                <View className="mb-6">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <Lock size={20} color={isFocused.password ? '#9333ea' : '#9ca3af'} />
                    </View>
                    <Input
                      value={password}
                      onChange={setPassword}
                      onFocus={() => setIsFocused({ ...isFocused, password: true })}
                      onBlur={() => setIsFocused({ ...isFocused, password: false })}
                      secureTextEntry={!showPassword}
                      placeholder="••••••••"
                      className={cn(
                        "pl-10 pr-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.password 
                          ? 'border-red-500' 
                          : isFocused.password ? 'border-purple-500' : 'border-gray-200'
                      )}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center justify-center h-12"
                    >
                      {showPassword ? (
                        <EyeOff size={20} color="#9ca3af" />
                      ) : (
                        <Eye size={20} color="#9ca3af" />
                      )}
                    </TouchableOpacity>
                  </View>
                  {errors.password ? (
                    <Text className="text-sm text-red-600 mt-1">{errors.password}</Text>
                  ) : null}
                </View>

                <Button
                  onPress={handleSubmit}
                  className="h-14 rounded-xl shadow-md overflow-hidden bg-transparent p-0"
                >
                  <LinearGradient
                    colors={['#4f46e5', '#9333ea', '#db2777']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="flex-1 w-full h-full items-center justify-center flex-row"
                  >
                     <LogIn size={20} color="white" className="mr-2" />
                     <Text className="text-white font-bold text-base ml-2">Sign In</Text>
                  </LinearGradient>
                </Button>

                <View className="mt-6 flex-row justify-center">
                  <Text className="text-gray-600">Don't have an account? </Text>
                  <TouchableOpacity onPress={onGoToSignup}>
                    <Text className="font-semibold text-purple-600">Sign up now</Text>
                  </TouchableOpacity>
                </View>

            </View>

            {/* Demo Credentials */}
            <View className="mt-8 bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100 items-center">
              <View className="flex-row items-center gap-2 mb-2">
                <Sparkles size={16} color="#4338ca" />
                <Text className="text-sm font-semibold text-indigo-900">Demo Credentials</Text>
              </View>
              <Text className="text-sm text-indigo-700 font-mono">📧 demo@example.com</Text>
              <Text className="text-sm text-indigo-700 font-mono">🔑 demo123</Text>
            </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
