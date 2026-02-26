import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, Platform } from 'react-native';
import { UserPlus, Mail, Lock, User, Phone, Building2, Eye, EyeOff, Sparkles, CheckCircle2, Shield, Zap, ArrowLeft } from 'lucide-react-native';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from './ui/utils';

export interface SignupData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  password: string;
}

interface SignupScreenProps {
  onSignup: (userData: SignupData) => void;
  onGoToLogin: () => void;
}

export function SignupScreen({ onSignup, onGoToLogin }: SignupScreenProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    password: '',
    confirmPassword: ''
  });

  const [isFocused, setIsFocused] = useState({
    fullName: false,
    email: false,
    phone: false,
    company: false,
    password: false,
    confirmPassword: false
  });

  const [passwordStrength, setPasswordStrength] = useState(0);

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
  };

  const validateForm = () => {
    const newErrors = {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      password: '',
      confirmPassword: ''
    };
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
      isValid = false;
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
      isValid = false;
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    // Simplified password complexity for mobile UX, or keep it strict if preferred
    // else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    //   newErrors.password = 'Password must contain uppercase, lowercase, and number';
    //   isValid = false;
    // }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const userData: SignupData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        password: formData.password
      };

      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => onSignup(userData) }
      ]);
    } else {
      Alert.alert('Error', 'Please fix the errors in the form');
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    
    if (field === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
    
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return 'bg-red-500';
    if (passwordStrength <= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength <= 3) return 'Medium';
    return 'Strong';
  };

  return (
    <View className="flex-1 bg-white">
      <LinearGradient
        colors={['#f0fdfa', '#eff6ff', '#eef2ff']} // teal-50, blue-50, indigo-50
        className="absolute inset-0"
      />
      
      {/* Background blobs */}
      <View className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-teal-300 opacity-30" />
      <View className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-300 opacity-30" />

      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingBottom: 40 }}>
            
            {/* Header branding */}
            <View className="items-center mb-8">
               <View className="flex-row items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm mb-6 border border-white/20">
                  <Sparkles size={16} color="#0d9488" />
                  <Text className="text-sm font-semibold text-teal-600">Business Management Pro</Text>
               </View>
               
               <TouchableOpacity onPress={onGoToLogin} className="absolute left-0 top-0 p-2">
                  <ArrowLeft size={24} color="#374151" />
               </TouchableOpacity>

               <View className="w-16 h-16 rounded-2xl items-center justify-center mb-4 shadow-md overflow-hidden bg-white">
                  <LinearGradient colors={['#14b8a6', '#3b82f6', '#6366f1']} className="absolute inset-0" />
                  <UserPlus size={32} color="white" />
               </View>
               
               <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">Create Account</Text>
               <Text className="text-gray-600 text-center">Start your free trial today</Text>
            </View>

            {/* Signup Card */}
            <View className="bg-white/80 rounded-3xl p-6 shadow-lg border border-white/40">
                
                {/* Full Name */}
                <View className="mb-4">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Full Name</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <User size={20} color={isFocused.fullName ? '#0d9488' : '#9ca3af'} />
                    </View>
                    <Input
                      value={formData.fullName}
                      onChangeText={(val) => handleInputChange('fullName', val)}
                      onFocus={() => setIsFocused({ ...isFocused, fullName: true })}
                      onBlur={() => setIsFocused({ ...isFocused, fullName: false })}
                      placeholder="John Doe"
                      className={cn(
                        "pl-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.fullName 
                          ? 'border-red-500' 
                          : isFocused.fullName ? 'border-teal-500' : 'border-gray-200'
                      )}
                    />
                  </View>
                  {errors.fullName ? <Text className="text-sm text-red-600 mt-1">{errors.fullName}</Text> : null}
                </View>

                {/* Email */}
                <View className="mb-4">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Email Address</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <Mail size={20} color={isFocused.email ? '#0d9488' : '#9ca3af'} />
                    </View>
                    <Input
                      value={formData.email}
                      onChangeText={(val) => handleInputChange('email', val)}
                      onFocus={() => setIsFocused({ ...isFocused, email: true })}
                      onBlur={() => setIsFocused({ ...isFocused, email: false })}
                      placeholder="you@example.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      className={cn(
                        "pl-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.email 
                          ? 'border-red-500' 
                          : isFocused.email ? 'border-teal-500' : 'border-gray-200'
                      )}
                    />
                  </View>
                  {errors.email ? <Text className="text-sm text-red-600 mt-1">{errors.email}</Text> : null}
                </View>

                {/* Phone & Company Row */}
                <View className="flex-row gap-4 mb-4">
                    <View className="flex-1">
                        <Text className="text-sm font-semibold text-gray-700 mb-2">Phone</Text>
                        <View className="relative">
                            <View className="absolute inset-y-0 left-0 pl-2 flex items-center justify-center z-10 h-12">
                            <Phone size={16} color={isFocused.phone ? '#0d9488' : '#9ca3af'} />
                            </View>
                            <Input
                            value={formData.phone}
                            onChangeText={(val) => handleInputChange('phone', val)}
                            onFocus={() => setIsFocused({ ...isFocused, phone: true })}
                            onBlur={() => setIsFocused({ ...isFocused, phone: false })}
                            placeholder="+1 234"
                            keyboardType="phone-pad"
                            className={cn(
                                "pl-8 h-14 rounded-xl border-2 bg-white/50 text-sm",
                                errors.phone 
                                ? 'border-red-500' 
                                : isFocused.phone ? 'border-teal-500' : 'border-gray-200'
                            )}
                            />
                        </View>
                    </View>
                     <View className="flex-1">
                        <Text className="text-sm font-semibold text-gray-700 mb-2">Company</Text>
                        <View className="relative">
                            <View className="absolute inset-y-0 left-0 pl-2 flex items-center justify-center z-10 h-12">
                            <Building2 size={16} color={isFocused.company ? '#0d9488' : '#9ca3af'} />
                            </View>
                            <Input
                            value={formData.company}
                            onChangeText={(val) => handleInputChange('company', val)}
                            onFocus={() => setIsFocused({ ...isFocused, company: true })}
                            onBlur={() => setIsFocused({ ...isFocused, company: false })}
                            placeholder="Acme Inc"
                            className={cn(
                                "pl-8 h-14 rounded-xl border-2 bg-white/50 text-sm",
                                errors.company 
                                ? 'border-red-500' 
                                : isFocused.company ? 'border-teal-500' : 'border-gray-200'
                            )}
                            />
                        </View>
                    </View>
                </View>

                {/* Password */}
                <View className="mb-4">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <Lock size={20} color={isFocused.password ? '#0d9488' : '#9ca3af'} />
                    </View>
                    <Input
                      value={formData.password}
                      onChangeText={(val) => handleInputChange('password', val)}
                      onFocus={() => setIsFocused({ ...isFocused, password: true })}
                      onBlur={() => setIsFocused({ ...isFocused, password: false })}
                      secureTextEntry={!showPassword}
                      placeholder="••••••••"
                      className={cn(
                        "pl-10 pr-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.password 
                          ? 'border-red-500' 
                          : isFocused.password ? 'border-teal-500' : 'border-gray-200'
                      )}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center justify-center h-12"
                    >
                      {showPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
                    </TouchableOpacity>
                  </View>
                   {/* Password Strength Indicator */}
                   {formData.password.length > 0 && (
                      <View className="mt-2 flex-row items-center gap-2">
                          <View className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <View 
                              className={cn("h-full", getPasswordStrengthColor())}
                              style={{ width: `${(passwordStrength / 5) * 100}%` }}
                            />
                          </View>
                          <Text className="text-xs font-medium text-gray-600">{getPasswordStrengthText()}</Text>
                      </View>
                    )}
                  {errors.password ? <Text className="text-sm text-red-600 mt-1">{errors.password}</Text> : null}
                </View>

                {/* Confirm Password */}
                <View className="mb-6">
                  <Text className="text-sm font-semibold text-gray-700 mb-2">Confirm Password</Text>
                  <View className="relative">
                    <View className="absolute inset-y-0 left-0 pl-3 flex items-center justify-center z-10 h-12">
                      <Lock size={20} color={isFocused.confirmPassword ? '#0d9488' : '#9ca3af'} />
                    </View>
                    <Input
                      value={formData.confirmPassword}
                      onChangeText={(val) => handleInputChange('confirmPassword', val)}
                      onFocus={() => setIsFocused({ ...isFocused, confirmPassword: true })}
                      onBlur={() => setIsFocused({ ...isFocused, confirmPassword: false })}
                      secureTextEntry={!showConfirmPassword}
                      placeholder="••••••••"
                      className={cn(
                        "pl-10 pr-10 h-14 rounded-xl border-2 bg-white/50",
                        errors.confirmPassword 
                          ? 'border-red-500' 
                          : isFocused.confirmPassword ? 'border-teal-500' : 'border-gray-200'
                      )}
                    />
                    <TouchableOpacity
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center justify-center h-12"
                    >
                       {showConfirmPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
                    </TouchableOpacity>
                  </View>
                  {errors.confirmPassword ? <Text className="text-sm text-red-600 mt-1">{errors.confirmPassword}</Text> : null}
                </View>

                <Button
                  onPress={handleSubmit}
                  className="h-14 rounded-xl shadow-md overflow-hidden bg-transparent p-0"
                >
                  <LinearGradient
                    colors={['#0d9488', '#2563eb', '#4f46e5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="flex-1 w-full h-full items-center justify-center flex-row"
                  >
                     <UserPlus size={20} color="white" className="mr-2" />
                     <Text className="text-white font-bold text-base ml-2">Create Account</Text>
                  </LinearGradient>
                </Button>

                <View className="mt-6 flex-row justify-center">
                  <Text className="text-gray-600">Already have an account? </Text>
                  <TouchableOpacity onPress={onGoToLogin}>
                    <Text className="font-semibold text-teal-600">Sign in</Text>
                  </TouchableOpacity>
                </View>

            </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
