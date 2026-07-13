

import { useState } from 'react';

import Navbar from '../components/layout/Navbar.jsx';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function SignInPage() {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGetOTP = () => {
    if (name.trim() && phoneNumber.trim() && phoneNumber.length === 10) {
      setLoading(true);
      // Simulate OTP sending
      setTimeout(() => {
        setLoading(false);
        setShowOTP(true);
      }, 1000);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.trim().length === 4) {
      setLoading(true);
      // Simulate OTP verification
      setTimeout(() => {
        setLoading(false);
        setIsVerified(true);
      }, 1000);
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(value);
  };

  const handleOTPChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setOtp(value);
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-linear-to-br from-slate-50 via-orange-50/20 to-white">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 -right-40 w-80 h-80 bg-linear-to-br from-red-200/20 to-orange-200/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-br from-orange-200/20 to-red-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 w-full max-w-md">
          {/* Success State */}
          {isVerified ? (
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-linear-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 animate-bounce">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">Account Created!</h1>
              <p className="text-slate-600 mb-8">
                Welcome to Cricbook, {name}! Your account has been successfully created.
              </p>
              <a
                href="/"
                className="w-full px-6 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all inline-block"
              >
                Go to Home
              </a>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 sm:p-10">
              {/* Back Button */}
              {showOTP && (
                <button
                  onClick={() => setShowOTP(false)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium mb-6 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              )}

              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                  {showOTP ? 'Verify OTP' : 'Create Account'}
                </h1>
                <p className="text-slate-600">
                  {showOTP
                    ? 'Enter the 4-digit OTP sent to your phone'
                    : 'Join Cricbook to book your favorite cricket ground'}
                </p>
              </div>

              {/* Form */}
              {!showOTP ? (
                <div className="space-y-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  {/* Phone Number Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <div className="flex items-center px-4 bg-slate-100 border-2 border-slate-300 rounded-lg">
                        <span className="text-slate-600 font-medium">+91</span>
                      </div>
                      <input
                        type="tel"
                        placeholder="Enter 10 digit number"
                        value={phoneNumber}
                        onChange={handlePhoneChange}
                        maxLength={10}
                        className="flex-1 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all text-slate-900 placeholder-slate-400"
                      />
                    </div>
                    {phoneNumber && phoneNumber.length !== 10 && (
                      <p className="text-sm text-red-500 mt-1">Phone number must be 10 digits</p>
                    )}
                  </div>

                  {/* Get OTP Button */}
                  <button
                    onClick={handleGetOTP}
                    disabled={!name.trim() || phoneNumber.length !== 10 || loading}
                    className="w-full px-6 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Sending OTP...
                      </span>
                    ) : (
                      'Get OTP'
                    )}
                  </button>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-slate-500">or</span>
                    </div>
                  </div>

                  {/* Sign In a */}
                  <p className="text-center text-slate-600">
                    Already have an account?{' '}
                    <a href="/login" className="text-red-600 hover:text-red-700 font-semibold">
                      Log In
                    </a>
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* OTP Display Info */}
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                    <p className="text-sm text-slate-600">
                      We've sent a 4-digit OTP to
                    </p>
                    <p className="font-semibold text-slate-900 text-lg">+91 {phoneNumber}</p>
                  </div>

                  {/* OTP Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      placeholder="0000"
                      value={otp}
                      onChange={handleOTPChange}
                      maxLength={4}
                      className="w-full px-4 py-4 text-center text-2xl font-bold tracking-widest border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all text-slate-900 placeholder-slate-400"
                    />
                    <p className="text-xs text-slate-500 mt-2">Enter 4-digit OTP</p>
                  </div>

                  {/* Verify OTP Button */}
                  <button
                    onClick={handleVerifyOTP}
                    disabled={otp.length !== 4 || loading}
                    className="w-full px-6 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Verifying...
                      </span>
                    ) : (
                      'Verify OTP'
                    )}
                  </button>

                  {/* Resend OTP */}
                  <div className="text-center">
                    <p className="text-sm text-slate-600">
                      Didn't receive OTP?{' '}
                      <button className="text-red-600 hover:text-red-700 font-semibold">
                        Resend
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
