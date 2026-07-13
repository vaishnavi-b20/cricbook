import { useState } from 'react';
import { useParams } from 'react-router-dom';
// import a from 'next/a';
import Navbar from '../components/layout/Navbar.jsx';
import { ArrowLeft, Star, MapPin, Clock, Users, Calendar, Check, AlertCircle, MessageCircle, Share2 } from 'lucide-react';

// interface BookingPageProps {
//   params: {
//     venueId: string;
//   };
// }

export default function BookingPage() {
  const { venueId } = useParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [players, setPlayers] = useState('');
  const [mainImage, setMainImage] = useState(0);

  // Mock venue data
  const venue = {
    id: venueId,
    name: 'Divine Sports Turf',
    type: 'turf',
    images: [
      'https://images.unsplash.com/photo-1461897104934-4c100cabe6e0?w=1000&h=600&fit=crop',
      'https://images.unsplash.com/photo-1624526267942-ab67cb7db225?w=1000&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587280591945-3e11f8a2fb47?w=1000&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549577613-56569eb266e7?w=1000&h=600&fit=crop',
    ],
    rating: 4.8,
    reviews: 248,
    location: 'Andheri East',
    address: 'Plot No. 45, Veera Industrial Estate, Andheri East',
    pricePerHour: 1200,
    description: 'Divine Sports Turf is a premium cricket facility featuring world-class infrastructure. Our 2-acre property includes multiple practice pitches, professional-grade turf, and state-of-the-art lighting systems. We host both casual matches and professional tournaments. The venue is equipped with world-class amenities and highly trained staff to ensure the best experience for all cricket enthusiasts.',
    amenities: ['Parking', 'Changing Rooms', 'LED Lights', 'Water Supply', 'First Aid Kit', 'WiFi', 'Cafeteria', 'Equipment Rental'],
    availableSlots: [
      { time: '06:00 AM - 07:00 AM', available: true },
      { time: '07:00 AM - 08:00 AM', available: true },
      { time: '08:00 AM - 09:00 AM', available: false },
      { time: '09:00 AM - 10:00 AM', available: true },
      { time: '04:00 PM - 05:00 PM', available: true },
      { time: '05:00 PM - 06:00 PM', available: true },
      { time: '06:00 PM - 07:00 PM', available: true },
      { time: '07:00 PM - 08:00 PM', available: false },
    ],
    reviews_list: [
      { name: 'Rajesh Kumar', rating: 5, text: 'Excellent ground quality and professional staff. Highly recommended!' },
      { name: 'Priya Sharma', rating: 4, text: 'Great facilities, but a bit pricey. Still worth it for tournaments.' },
      { name: 'Amit Patel', rating: 5, text: 'Best cricket turf in Mumbai. Booking experience was smooth.' },
    ],
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedSlot || !players) {
      alert('Please fill all fields');
      return;
    }
    alert(`Booking confirmed for ${selectedDate} at ${selectedSlot}`);
  };

  return (
    <div className="w-full bg-white min-h-screen">
      <Navbar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <a
          href={`/venues/mumbai`}
          className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Venues
        </a>
      </div>

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-4 gap-3 h-96">
          {/* Main Image */}
          <div className="col-span-3 rounded-lg overflow-hidden shadow-lg">
            <img
              src={venue.images[mainImage]}
              alt="Venue main"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          {/* Thumbnail Images */}
          <div className="flex flex-col gap-3">
            {venue.images.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(idx)}
                className={`rounded-lg overflow-hidden cursor-pointer transition-all ${
                  mainImage === idx ? 'ring-2 ring-red-500 scale-95' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <img src={image} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Section - Venue Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Venue Header */}
            <div className="border-b border-slate-200 pb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2">{venue.name}</h1>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-slate-900">{venue.rating}</span>
                      <span className="text-slate-600 text-sm">({venue.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-5 h-5" />
                      {venue.location}
                    </div>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <Share2 className="w-6 h-6 text-slate-600" />
                </button>
              </div>
              <p className="text-slate-600">{venue.address}</p>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Venue</h2>
              <p className="text-slate-600 leading-relaxed text-lg">{venue.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {venue.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                    <Check className="w-5 h-5 text-red-500 shrink-0" />
                    <span className="text-slate-900 font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Available Time Slots</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {venue.availableSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedSlot(slot.time)}
                    disabled={!slot.available}
                    className={`p-4 rounded-lg font-medium transition-all transform ${
                      slot.available
                        ? selectedSlot === slot.time
                          ? 'bg-linear-to-r from-red-500 to-orange-600 text-white scale-105 shadow-lg'
                          : 'bg-slate-100 text-slate-900 hover:bg-slate-200 hover:scale-105'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{slot.time.split(' - ')[0]}</div>
                    <div className="text-xs opacity-80">{slot.available ? 'Available' : 'Booked'}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-blue-600" />
                Policies & Guidelines
              </h2>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 min-w-fit">• Cancellation:</span>
                  <span>Free cancellation up to 24 hours before booking. 50% refund for cancellations within 24 hours.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 min-w-fit">• Timings:</span>
                  <span>Players must arrive 15 minutes before the scheduled time. Gate closes at 9 PM sharp.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 min-w-fit">• Safety:</span>
                  <span>All players must follow ground safety rules. Aggressive behavior will result in immediate removal.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 min-w-fit">• Equipment:</span>
                  <span>Basic equipment provided. Premium equipment available for additional charges.</span>
                </li>
              </ul>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Guest Reviews ({venue.reviews})
              </h2>
              <div className="space-y-4">
                {venue.reviews_list.map((review, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-900">{review.name}</h3>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section - Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xl p-6 sticky top-24 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Book Now</h2>

              {/* Price Display */}
              <div className="bg-linear-to-br from-red-500 to-orange-600 text-white rounded-xl p-6 mb-6 shadow-lg">
                <p className="text-red-100 text-sm mb-1">Price per hour</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">₹{venue.pricePerHour}</span>
                  <span className="text-red-100">/hour</span>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4 mb-6">
                {/* Date Input */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Select Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
                  />
                </div>

                {/* Players Input */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Number of Players</label>
                  <select
                    value={players}
                    onChange={(e) => setPlayers(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
                  >
                    <option value="">Select players</option>
                    <option value="6">6 Players</option>
                    <option value="8">8 Players</option>
                    <option value="10">10 Players</option>
                    <option value="12">12 Players</option>
                  </select>
                </div>

                {/* Selected Slot Display */}
                {selectedSlot && (
                  <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3">
                    <p className="text-xs text-green-700 font-semibold">Selected Time Slot</p>
                    <p className="font-bold text-green-900 flex items-center gap-2 mt-1">
                      <Clock className="w-4 h-4" />
                      {selectedSlot}
                    </p>
                  </div>
                )}
              </div>

              {/* Cost Summary */}
              <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Base Price</span>
                    <span className="font-bold text-slate-900">₹{venue.pricePerHour}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Taxes & Fees</span>
                    <span className="font-bold text-slate-900">₹200</span>
                  </div>
                  <div className="border-t border-slate-300 pt-3 flex justify-between">
                    <span className="text-lg font-bold text-slate-900">Total Amount</span>
                    <span className="text-lg font-bold text-red-600">₹{venue.pricePerHour + 200}</span>
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBooking}
                className="w-full px-6 py-4 bg-linear-to-r from-red-500 to-orange-600 text-white font-bold rounded-lg hover:shadow-2xl transition-all transform hover:scale-105 mb-3"
              >
                Complete Booking
              </button>

              <p className="text-xs text-slate-500 text-center">
                Secure payment. Confirmation will be sent to your email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
