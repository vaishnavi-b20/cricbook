'use client';

import { useState } from 'react';

import { Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [error, setError] = useState('');

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      setPhoneNumber(value);
      setError('');
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setError('');
  };

  const validateForm = () => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return false;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setLoginSuccess(true);

    // Redirect to home after 2 seconds
    setTimeout(() => {
      window.location.href = '/';
    }, 2000);
  };

  if (loginSuccess) {
    return (
      <div className="w-full min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="w-20 h-20 bg-linear-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Welcome Back!</h2>
            <p className="text-slate-600 mb-6">You have successfully logged in to Cricbook</p>
            <p className="text-slate-500">Redirecting to home...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-slate-50 via-orange-50/30 to-white">
      <Navbar />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] px-4 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-block mb-6 px-4 py-2 bg-orange-100/60 backdrop-blur-sm rounded-full border border-orange-300/30">
              <p className="text-sm font-semibold text-orange-700">Welcome Back to Cricbook</p>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-3">Login</h1>
            <p className="text-slate-600">Sign in to your account and start booking cricket grounds</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
            
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
            )}

            {/* Phone Number Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Phone Number
              </label>
              <div className="flex items-center bg-slate-50 border-2 border-slate-200 rounded-lg focus-within:border-orange-500 focus-within:bg-white transition-all">
                <span className="px-4 text-slate-600 font-medium">+91</span>
                <input
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  maxLength={10}
                  className="flex-1 px-4 py-3 bg-transparent outline-none text-slate-900 placeholder-slate-400"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {phoneNumber.length}/10 digits
              </p>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold text-slate-900">
                  Password
                </label>
                <a href="#" className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">
                  Forgot?
                </a>
              </div>
              <div className="flex items-center bg-slate-50 border-2 border-slate-200 rounded-lg focus-within:border-orange-500 focus-within:bg-white transition-all">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={handlePasswordChange}
                  className="flex-1 px-4 py-3 bg-transparent outline-none text-slate-900 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !phoneNumber || !password}
              className="w-full py-3 bg-linear-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 disabled:from-slate-300 disabled:to-slate-300 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                'Submit'
              )}
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-600">Don't have an account?</span>
              </div>
            </div>

            {/* Sign Up a */}
            <a
              href="/signup"
              className="w-full py-3 border-2 border-slate-300 hover:border-orange-500 text-slate-700 hover:text-orange-600 font-semibold rounded-lg transition-all text-center"
            >
              Create Account
            </a>
          </form>

          {/* Footer Text */}
          <p className="text-center text-xs text-slate-500 mt-6">
            By logging in, you agree to our{' '}
            <a href="#" className="text-orange-600 hover:underline">
              Terms of Service
            </a>
            {' '}and{' '}
            <a href="#" className="text-orange-600 hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
