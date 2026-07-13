

import { useState } from 'react';
// import Link from 'next/link';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import { Search, MapPin, Star, Clock } from 'lucide-react';
import { useParams } from 'react-router-dom';

// interface Venue {
//   id: string;
//   name: string;
//   type: 'turf' | 'ground';
//   image: string;
//   rating: number;
//   location: string;
//   address: string;
//   pricePerHour?: number;
//   slotsPerThreeHours?: number;
// }

export default function VenuesPage({ params }) {
  const {city} = useParams();
  const formattedCity =
  city && typeof city === "string"
    ? city.charAt(0).toUpperCase() + city.slice(1)
    : "All Cities";
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Mock venue data for Mumbai
  const venues = [
    {
      id: '1',
      name: 'Divine Sports Turf',
      type: 'turf',
      image: 'https://images.unsplash.com/photo-1461897104934-4c100cabe6e0?w=500&h=350&fit=crop',
      rating: 4.8,
      location: 'Andheri East',
      address: 'Plot No. 45, Veera Industrial Estate, Andheri East',
      pricePerHour: 1200,
    },
    {
      id: '2',
      name: 'The Bombay Cricket Grounds',
      type: 'ground',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=350&fit=crop',
      rating: 4.9,
      location: 'Fort',
      address: 'Marine Drive, Fort, Mumbai',
      slotsPerThreeHours: 2500,
    },
    {
      id: '3',
      name: 'Powai Elite Turf',
      type: 'turf',
      image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=350&fit=crop',
      rating: 4.7,
      location: 'Powai',
      address: 'Hiranandani Garden, Powai',
      pricePerHour: 1500,
    },
    {
      id: '4',
      name: 'Vile Parle Sports Arena',
      type: 'ground',
      image: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?w=500&h=350&fit=crop',
      rating: 4.6,
      location: 'Vile Parle',
      address: 'Near IGI Airport Road, Vile Parle',
      slotsPerThreeHours: 2000,
    },
    {
      id: '5',
      name: 'Bandra Cricket Pitch',
      type: 'turf',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&h=350&fit=crop',
      rating: 4.9,
      location: 'Bandra',
      address: 'Linking Road Area, Bandra West',
      pricePerHour: 1800,
    },
    {
      id: '6',
      name: 'Thane International Ground',
      type: 'ground',
      image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?w=500&h=350&fit=crop',
      rating: 4.8,
      location: 'Thane',
      address: 'Eastern Express Highway, Thane East',
      slotsPerThreeHours: 3000,
    },
    {
      id: '7',
      name: 'Navi Mumbai Turf Club',
      type: 'turf',
      image: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?w=500&h=350&fit=crop',
      rating: 4.5,
      location: 'Navi Mumbai',
      address: 'CBD Belapur, Navi Mumbai',
      pricePerHour: 1000,
    },
    {
      id: '8',
      name: 'Malad Sports Complex',
      type: 'ground',
      image: 'https://images.unsplash.com/photo-1461897104934-4c100cabe6e0?w=500&h=350&fit=crop',
      rating: 4.7,
      location: 'Malad',
      address: 'Malad West, Mumbai',
      slotsPerThreeHours: 1800,
    },
  ];

  // Filter venues
  const filteredVenues = venues.filter((venue) => {
    const matchesSearch =
      venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || venue.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <Navbar />

      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Cricket Venues in <span className="bg-linear-to-r from-red-500 to-orange-600 bg-clip-text text-transparent">{formattedCity}</span>
          </h1>
          <p className="text-slate-600 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            {filteredVenues.length} venues available
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex items-center bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 focus-within:border-red-400 transition-colors">
            <Search className="w-5 h-5 ml-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search venues by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 outline-none text-slate-900 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Type Filter */}
        <div className="flex gap-3 mb-10 flex-wrap">
          <button
            onClick={() => setFilterType('all')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filterType === 'all'
                ? 'bg-linear-to-r from-red-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border border-slate-300 hover:border-red-500'
            }`}
          >
            All Venues
          </button>
          <button
            onClick={() => setFilterType('turf')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filterType === 'turf'
                ? 'bg-linear-to-r from-red-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border border-slate-300 hover:border-red-500'
            }`}
          >
            Turfs (Hourly)
          </button>
          <button
            onClick={() => setFilterType('ground')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filterType === 'ground'
                ? 'bg-linear-to-r from-red-500 to-orange-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border border-slate-300 hover:border-red-500'
            }`}
          >
            Grounds (3-Hour Slots)
          </button>
        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVenues.map((venue, index) => (
            <Link
              key={venue.id}
              to={`/bookings/${venue.id}`}
              className="h-full"
            >
              <div
                className="h-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group animate-fade-in"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-48 bg-slate-200">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Type Badge */}
                  <div className="absolute top-3 right-3 bg-linear-to-r from-red-500 to-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {venue.type === 'turf' ? '⏱️ Hourly' : '⏳ 3-Hour'}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Name and Rating */}
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-900 flex-1 line-clamp-2">
                      {venue.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg ml-2 whitespace-nowrap">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-slate-900">{venue.rating}</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600 line-clamp-2">{venue.address}</p>
                  </div>

                  {/* Price Section */}
                  <div className="border-t border-slate-200 pt-3">
                    {venue.type === 'turf' ? (
                      <div>
                        <p className="text-sm text-slate-500">Per Hour Price</p>
                        <p className="text-2xl font-bold text-slate-900">
                          ₹{venue.pricePerHour}
                          <span className="text-sm text-slate-600 font-normal">/hour</span>
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-slate-500">3-Hour Slot</p>
                        <p className="text-2xl font-bold text-slate-900">
                          ₹{venue.slotsPerThreeHours}
                          <span className="text-sm text-slate-600 font-normal">/slot</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-4 px-4 py-2.5 bg-linear-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all group-hover:opacity-90">
                    Book Now
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredVenues.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🏏</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No Venues Found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-fade-in {
          animation: fadeInScale 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
