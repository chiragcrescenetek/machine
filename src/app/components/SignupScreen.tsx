import { useState } from 'react';
import { UserPlus, Mail, Lock, User, Phone, Building2, Eye, EyeOff, Sparkles, CheckCircle2, Shield, Zap, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';

interface SignupScreenProps {
  onSignup: (userData: SignupData) => void;
  onGoToLogin: () => void;
}

export interface SignupData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  password: string;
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

  const [showSuccess, setShowSuccess] = useState(false);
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
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
      isValid = false;
    }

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setShowSuccess(true);
      
      const userData: SignupData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        password: formData.password
      };

      setTimeout(() => {
        toast.success('Account created successfully!');
        onSignup(userData);
      }, 1500);
    } else {
      toast.error('Please fix the errors in the form');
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
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-teal-50 via-blue-50 to-indigo-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative min-h-screen flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Branding */}
          <div className="hidden lg:block space-y-8 text-center lg:text-left px-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <Sparkles className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-semibold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Join Business Management Pro
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Start Your
                </span>
                <br />
                <span className="text-gray-900">Journey Today</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-lg">
                Join thousands of businesses already using our platform to streamline operations and boost productivity.
              </p>
            </div>

            <div className="space-y-4 max-w-lg">
              <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Easy Setup</h3>
                  <p className="text-sm text-gray-600">Get started in minutes with our intuitive onboarding process</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
                  <p className="text-sm text-gray-600">Your data is encrypted and protected with enterprise-grade security</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
                  <p className="text-sm text-gray-600">Our team is always here to help you succeed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Signup form */}
          <div className="w-full max-w-md mx-auto space-y-6">
            {/* Mobile header */}
            <div className="lg:hidden text-center space-y-3 mb-8">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <Sparkles className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-semibold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Business Management Pro
                </span>
              </div>
            </div>

            {/* Back button */}
            <div className="flex items-center justify-between">
              <button
                onClick={onGoToLogin}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Back to Login</span>
              </button>
            </div>

            {/* Signup card */}
            {showSuccess ? (
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 text-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                  <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 via-blue-500 to-indigo-500 rounded-full mb-6 shadow-lg">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Welcome Aboard!</h2>
                <p className="text-gray-600 mb-6">Your account has been created successfully. Get ready to transform your business management.</p>
                <div className="flex items-center justify-center gap-2 text-sm text-teal-600">
                  <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce animation-delay-2000"></div>
                  <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce animation-delay-4000"></div>
                </div>
              </div>
            ) : (
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 via-blue-500 to-indigo-500 rounded-2xl mb-4 shadow-lg">
                    <UserPlus className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
                  <p className="text-gray-600">Start your free trial today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Full Name *
                    </Label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                        isFocused.fullName ? 'text-teal-600' : 'text-gray-400'
                      }`}>
                        <User className="h-5 w-5" />
                      </div>
                      <Input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        onFocus={() => setIsFocused({ ...isFocused, fullName: true })}
                        onBlur={() => setIsFocused({ ...isFocused, fullName: false })}
                        placeholder="John Doe"
                        className={`pl-12 pr-4 h-12 rounded-xl border-2 transition-all ${
                          errors.fullName 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                        } bg-white/50`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Email Address *
                    </Label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                        isFocused.email ? 'text-teal-600' : 'text-gray-400'
                      }`}>
                        <Mail className="h-5 w-5" />
                      </div>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        onFocus={() => setIsFocused({ ...isFocused, email: true })}
                        onBlur={() => setIsFocused({ ...isFocused, email: false })}
                        placeholder="you@example.com"
                        className={`pl-12 pr-4 h-12 rounded-xl border-2 transition-all ${
                          errors.email 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                        } bg-white/50`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-2 block">
                        Phone *
                      </Label>
                      <div className="relative group">
                        <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                          isFocused.phone ? 'text-teal-600' : 'text-gray-400'
                        }`}>
                          <Phone className="h-5 w-5" />
                        </div>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          onFocus={() => setIsFocused({ ...isFocused, phone: true })}
                          onBlur={() => setIsFocused({ ...isFocused, phone: false })}
                          placeholder="+1 234 567"
                          className={`pl-12 pr-4 h-12 rounded-xl border-2 transition-all ${
                            errors.phone 
                              ? 'border-red-500 focus:border-red-500' 
                              : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                          } bg-white/50`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                          <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="company" className="text-sm font-semibold text-gray-700 mb-2 block">
                        Company *
                      </Label>
                      <div className="relative group">
                        <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                          isFocused.company ? 'text-teal-600' : 'text-gray-400'
                        }`}>
                          <Building2 className="h-5 w-5" />
                        </div>
                        <Input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleInputChange('company', e.target.value)}
                          onFocus={() => setIsFocused({ ...isFocused, company: true })}
                          onBlur={() => setIsFocused({ ...isFocused, company: false })}
                          placeholder="Acme Inc"
                          className={`pl-12 pr-4 h-12 rounded-xl border-2 transition-all ${
                            errors.company 
                              ? 'border-red-500 focus:border-red-500' 
                              : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                          } bg-white/50`}
                        />
                      </div>
                      {errors.company && (
                        <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                          <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Password *
                    </Label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                        isFocused.password ? 'text-teal-600' : 'text-gray-400'
                      }`}>
                        <Lock className="h-5 w-5" />
                      </div>
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        onFocus={() => setIsFocused({ ...isFocused, password: true })}
                        onBlur={() => setIsFocused({ ...isFocused, password: false })}
                        placeholder="••••••••"
                        className={`pl-12 pr-12 h-12 rounded-xl border-2 transition-all ${
                          errors.password 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                        } bg-white/50`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${getPasswordStrengthColor()} transition-all duration-300`}
                              style={{ width: `${(passwordStrength / 5) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-gray-600">{getPasswordStrengthText()}</span>
                        </div>
                      </div>
                    )}
                    {errors.password && (
                      <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                        {errors.password}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Confirm Password *
                    </Label>
                    <div className="relative group">
                      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${
                        isFocused.confirmPassword ? 'text-teal-600' : 'text-gray-400'
                      }`}>
                        <Lock className="h-5 w-5" />
                      </div>
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        onFocus={() => setIsFocused({ ...isFocused, confirmPassword: true })}
                        onBlur={() => setIsFocused({ ...isFocused, confirmPassword: false })}
                        placeholder="••••••••"
                        className={`pl-12 pr-12 h-12 rounded-xl border-2 transition-all ${
                          errors.confirmPassword 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gray-200 focus:border-teal-500 hover:border-gray-300'
                        } bg-white/50`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  <div className="flex items-start pt-2">
                    <input
                      id="terms"
                      type="checkbox"
                      required
                      className="w-4 h-4 rounded border-2 border-gray-300 text-teal-600 focus:ring-2 focus:ring-teal-500 focus:ring-offset-0 transition-all mt-0.5"
                    />
                    <label htmlFor="terms" className="ml-3 block text-sm text-gray-700">
                      I agree to the{' '}
                      <a href="#" className="font-semibold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent hover:from-teal-700 hover:to-blue-700">
                        Terms and Conditions
                      </a>
                      {' '}and{' '}
                      <a href="#" className="font-semibold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent hover:from-teal-700 hover:to-blue-700">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 hover:from-teal-700 hover:via-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] font-semibold text-base"
                  >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Create Account
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">Or sign up with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      className="h-12 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="h-12 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="h-12 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={onGoToLogin}
                  className="font-semibold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent hover:from-teal-700 hover:to-blue-700 transition-all"
                >
                  Sign in →
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
