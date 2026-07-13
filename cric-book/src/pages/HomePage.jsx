

import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import bgImage from "../assets/cricket-bg.png";
import { Search, ArrowRight, Zap, Users, Trophy } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');

  const sports = [
    { emoji: '⚽', top: '8%', left: '8%', delay: 0 },
    { emoji: '🏀', top: '15%', right: '10%', delay: 0.5 },
    { emoji: '🎾', top: '45%', left: '5%', delay: 1 },
    { emoji: '🏐', top: '60%', right: '6%', delay: 0.3 },
    { emoji: '🏓', top: '70%', left: '10%', delay: 1.5 },
    { emoji: '🏸', top: '25%', right: '3%', delay: 0.8 },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Instant Booking',
      description: 'Reserve your spot in seconds with real-time availability'
    },
    {
      icon: Users,
      title: 'Connect Players',
      description: 'Find teammates and build your sports community'
    },
    {
      icon: Trophy,
      title: 'Join Tournaments',
      description: 'Compete in exciting events and win prizes'
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const city = searchQuery.toLowerCase().trim();
      navigate(`/venues/${city}`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative w-full min-h-screen bg-linear-to-br from-slate-50 via-cyan-50/30 to-white overflow-hidden">
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 -right-40 w-80 h-80 bg-linear-to-br from-cyan-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-br from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Sports Emojis */}
        {sports.map((sport, index) => (
          <div
            key={index}
            className="absolute text-5xl opacity-60 pointer-events-none select-none"
            style={{
              top: sport.top,
              left: sport.left,
              right: sport.right,
              animation: `float 6s ease-in-out infinite`,
              animationDelay: `${sport.delay}s`,
            }}
          >
            {sport.emoji}
          </div>
        ))}

        {/* Background Image */}
        {/* <div className="absolute inset-0">
          <img
            src={bgImage}
            alt="background"
            className="w-full h-full object-cover"
          /> */}

          {/* Overlay for dim effect */}
          {/* <div className="absolute inset-0 bg-black/50"></div>
        </div> */}

        {/* Main Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16">
          
          {/* Hero Heading */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block mb-6 px-4 py-2 bg-cyan-100/60 backdrop-blur-sm rounded-full border border-cyan-300/30">
              <p className="text-sm font-semibold text-cyan-700">The Ultimate Cricket Ground Booking Platform</p>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-slate-900">Book Your</span>
              <span className="block bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Cricket Venue
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
              Find premium cricket grounds near you, check real-time availability, and book your favorite pitch instantly. Play cricket anytime, anywhere with Cricbook.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={`/venues`} className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:scale-105">
                Explore Venues
              </a>
              <button className="px-8 py-3 border-2 border-slate-300 text-slate-700 font-semibold rounded-lg hover:border-cyan-500 hover:text-cyan-600 transition-colors flex items-center justify-center gap-2">
                Learn More <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Promo Banner */}
          <div className="max-w-3xl mx-auto mb-12 bg-linear-to-r from-cyan-100/40 to-blue-100/40 backdrop-blur-sm border border-cyan-200/50 rounded-xl px-6 sm:px-8 py-4 text-center">
            <p className="text-sm sm:text-base font-semibold text-cyan-800">
              🏏 New users get 500 credits on signup. Enough for your first booking!
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 hover:border-orange-300 transition-colors">
              <div className="flex items-center px-5 text-slate-400 bg-slate-50 sm:bg-white">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Search cricket grounds, cities, or grounds..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-5 py-4 outline-none text-slate-900 placeholder-slate-400 bg-white"
              />
              <button 
                onClick={handleSearch}
                className="bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 font-semibold transition-all hover:scale-105"
              >
                Find
              </button>
            </div>
          </div>

          {/* Popular Cities */}
          <div className="text-center">
            <p className="text-sm sm:text-base text-slate-500 mb-4 font-medium">Popular in your area</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Mumbai', 'Bangalore', 'Delhi', 'Pune'].map((city) => (
                <a
                  key={city}
                  href={`/venues/${city.toLowerCase()}`}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-cyan-100 text-slate-700 hover:text-cyan-700 rounded-full font-medium text-sm transition-all"
                >
                  {city}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Why Choose Cricbook?</h2>
          <p className="text-lg text-slate-600">Everything you need for the perfect cricket experience</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="p-8 bg-linear-to-br from-slate-50 to-slate-100/50 rounded-xl border border-slate-200 hover:border-cyan-300 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-linear-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />

      {/* Float Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
}
