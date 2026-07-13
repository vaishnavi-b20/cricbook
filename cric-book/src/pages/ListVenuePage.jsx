'use client';

import { useState } from 'react';
// import Link from 'next/link';
import Navbar from '../components/layout/Navbar.jsx';
import { ArrowLeft, CheckCircle2, AlertCircle, Upload, Plus, X } from 'lucide-react';

export default function ListVenuePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [sportsOffered, setSportsOffered] = useState([]);

  const [formData, setFormData] = useState({
    ownerName: '',
    email: '',
    phone: '',
    venueName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    venueType: '',
    capacity: '',
    hourlyRate: '',
    openingTime: '',
    closingTime: '',
    description: '',
    website: '',
    instagram: '',
  });

  const facilityOptions = ['Parking', 'Restrooms', 'Changing Rooms', 'Cafeteria', 'Equipment Rental', 'First Aid', 'WiFi', 'Air Conditioning', 'Lighting', 'Security'];
  const sportsOptions = ['Cricket', 'Football', 'Basketball', 'Tennis', 'Badminton', 'Volleyball', 'Table Tennis', 'Pickleball', 'Hockey'];
  const venueTypes = ['Indoor Cricket Hall', 'Outdoor Ground', 'Hybrid Facility', 'Mini Turf', 'Full Size Turf'];
  const indianStates = ['Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Telangana', 'Rajasthan', 'Punjab'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleFacility = (facility) => {
    setFacilities(prev => 
      prev.includes(facility) ? prev.filter(f => f !== facility) : [...prev, facility]
    );
  };

  const toggleSport = (sport) => {
    setSportsOffered(prev => 
      prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]
    );
  };

  const handleImageUpload = (e) => {
    const files = e.currentTarget.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setUploadedImages(prev => [...prev, event.target.result ]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="w-full bg-white min-h-screen">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-linear-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Application Submitted!</h1>
          <p className="text-xl text-slate-600 mb-8">Thank you for listing your venue on Cricbook. Our team will review your application and get back to you within 24-48 hours.</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-slate-700"><span className="font-semibold">What's next?</span> You'll receive a confirmation email at <strong>{formData.email}</strong> with further instructions on how to manage your venue listings, pricing, and availability.</p>
          </div>
          <a href="/" className="inline-block px-8 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
            Go to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-linear-to-b from-slate-50 to-white min-h-screen">
      <Navbar />

      {/* Header Section */}
      <div className="bg-linear-to-r from-red-500/10 via-orange-500/10 to-red-500/10 border-b border-orange-200/50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold mb-6">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </a>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-3">List Your Cricket Venue</h1>
          <p className="text-lg text-slate-600">Join Cricbook and reach thousands of cricket enthusiasts looking to book grounds and turfs in your area.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step < currentStep ? 'bg-green-500 text-white' : 
                  step === currentStep ? 'bg-linear-to-r from-red-500 to-orange-600 text-white ring-4 ring-orange-200' : 
                  'bg-slate-200 text-slate-600'
                }`}>
                  {step < currentStep ? <CheckCircle2 className="w-6 h-6" /> : step}
                </div>
                {step < 4 && <div className={`flex-1 h-1 mx-2 ${step < currentStep ? 'bg-green-500' : 'bg-slate-200'}`}></div>}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm font-semibold text-slate-600">
            <span>Basic Info</span>
            <span>Venue Details</span>
            <span>Facilities & Pricing</span>
            <span>Review & Submit</span>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="p-8 sm:p-12 animate-fadeIn">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Basic Information</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Owner/Manager Name *</label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Phone Number *</label>
                    <div className="flex gap-2">
                      <span className="px-4 py-3 bg-slate-100 border-2 border-slate-300 rounded-lg font-semibold text-slate-600">+91</span>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        maxLength="10"
                        className="flex-1 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Venue Name *</label>
                    <input
                      type="text"
                      name="venueName"
                      value={formData.venueName}
                      onChange={handleInputChange}
                      placeholder="e.g., Divine Sports Turf"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-10">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-8 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Location & Venue Details */}
          {currentStep === 2 && (
            <div className="p-8 sm:p-12 animate-fadeIn">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Location & Venue Details</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Complete Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street address, building name, etc."
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g., Mumbai"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">State *</label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all bg-white"
                    >
                      <option value="">Select State</option>
                      {indianStates.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="400001"
                      maxLength="6"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Venue Type *</label>
                    <select
                      name="venueType"
                      value={formData.venueType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all bg-white"
                    >
                      <option value="">Select Type</option>
                      {venueTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Maximum Capacity *</label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleInputChange}
                      placeholder="e.g., 30"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-10">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-8 py-3 border-2 border-slate-300 text-slate-900 font-bold rounded-lg hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-8 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Facilities & Pricing */}
          {currentStep === 3 && (
            <div className="p-8 sm:p-12 animate-fadeIn">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Facilities, Sports & Pricing</h2>
              <div className="space-y-8">
                {/* Sports Offered */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-4">Sports Offered *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {sportsOptions.map(sport => (
                      <button
                        key={sport}
                        onClick={() => toggleSport(sport)}
                        className={`px-4 py-3 rounded-lg font-medium transition-all border-2 ${
                          sportsOffered.includes(sport)
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-red-300'
                        }`}
                      >
                        {sportsOffered.includes(sport) && <CheckCircle2 className="w-4 h-4 inline mr-2" />}
                        {sport}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Facilities */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-4">Available Facilities *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {facilityOptions.map(facility => (
                      <button
                        key={facility}
                        onClick={() => toggleFacility(facility)}
                        className={`px-4 py-3 rounded-lg font-medium transition-all border-2 ${
                          facilities.includes(facility)
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-red-300'
                        }`}
                      >
                        {facilities.includes(facility) && <CheckCircle2 className="w-4 h-4 inline mr-2" />}
                        {facility}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pricing & Timing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Hourly Rate (₹) *</label>
                    <input
                      type="number"
                      name="hourlyRate"
                      value={formData.hourlyRate}
                      onChange={handleInputChange}
                      placeholder="1200"
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Opening Time *</label>
                    <input
                      type="time"
                      name="openingTime"
                      value={formData.openingTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">Closing Time *</label>
                    <input
                      type="time"
                      name="closingTime"
                      value={formData.closingTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                    />
                  </div>
                </div>

                {/* Venue Images */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-4">Venue Images</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-red-500 transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600 font-semibold">Drop images here or click to upload</p>
                    <p className="text-sm text-slate-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                      {uploadedImages.map((image, idx) => (
                        <div key={idx} className="relative group">
                          <img src={image} alt={`Uploaded ${idx}`} className="w-full h-32 object-cover rounded-lg" />
                          <button
                            onClick={() => removeImage(idx)}
                            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-between mt-10">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-8 py-3 border-2 border-slate-300 text-slate-900 font-bold rounded-lg hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-8 py-3 bg-linear-to-r from-red-500 to-orange-600 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="p-8 sm:p-12 animate-fadeIn">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Review & Submit</h2>
              
              <div className="space-y-8">
                {/* Owner Info Summary */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4 text-lg">Owner Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700">
                    <div><span className="font-semibold">Owner Name:</span> {formData.ownerName}</div>
                    <div><span className="font-semibold">Email:</span> {formData.email}</div>
                    <div><span className="font-semibold">Phone:</span> +91 {formData.phone}</div>
                    <div><span className="font-semibold">Venue Name:</span> {formData.venueName}</div>
                  </div>
                </div>

                {/* Location Summary */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4 text-lg">Location Details</h3>
                  <div className="text-slate-700">
                    <div className="font-semibold">{formData.address}</div>
                    <div>{formData.city}, {formData.state} {formData.pincode}</div>
                  </div>
                </div>

                {/* Venue Details Summary */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4 text-lg">Venue Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700">
                    <div><span className="font-semibold">Type:</span> {formData.venueType}</div>
                    <div><span className="font-semibold">Capacity:</span> {formData.capacity} players</div>
                    <div><span className="font-semibold">Hourly Rate:</span> ₹{formData.hourlyRate}</div>
                    <div><span className="font-semibold">Hours:</span> {formData.openingTime} - {formData.closingTime}</div>
                  </div>
                </div>

                {/* Sports & Facilities Summary */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4 text-lg">Sports & Facilities</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="font-semibold text-slate-900 mb-2">Sports Offered:</p>
                      <div className="flex flex-wrap gap-2">
                        {sportsOffered.map(sport => (
                          <span key={sport} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                            {sport}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-2">Facilities:</p>
                      <div className="flex flex-wrap gap-2">
                        {facilities.map(facility => (
                          <span key={facility} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex gap-3">
                    <input type="checkbox" id="terms" className="mt-1" />
                    <label htmlFor="terms" className="text-slate-700">
                      I agree to Cricbook's <a href="#" className="text-red-600 hover:underline">Terms of Service</a> and <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>. I confirm that all information provided is accurate and I have the authority to list this venue.
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-10">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-8 py-3 border-2 border-slate-300 text-slate-900 font-bold rounded-lg hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="px-8 py-3 bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-linear-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Need Help?</h3>
          <p className="text-slate-600 mb-4">Contact our support team for assistance</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="mailto:support@cricbook.com" className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold">
              📧 support@cricbook.com
            </a>
            <a href="tel:+918830071190" className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold">
              📞 +91 88300 71190
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
