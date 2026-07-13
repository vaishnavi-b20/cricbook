

import { useState } from 'react';

import { Menu, X, Zap } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/98 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-linear-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="hidden sm:block text-xl font-bold tracking-tight">
              <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                SportHub
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <a 
              href={`/venues`} 
              className="px-4 py-2 text-slate-600 hover:text-cyan-600 font-medium text-sm transition-colors relative group"
            >
              Explore Venues
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all"></span>
            </a>
            <a 
              href="#" 
              className="px-4 py-2 text-slate-600 hover:text-cyan-600 font-medium text-sm transition-colors relative group"
            >
              Tournaments
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all"></span>
            </a>
            <a 
              href="#" 
              className="px-4 py-2 text-slate-600 hover:text-cyan-600 font-medium text-sm transition-colors relative group"
            >
              My Bookings
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all"></span>
            </a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a href="/ListVenuePage" className="px-5 py-2 text-sm font-semibold text-cyan-600 border-2 border-cyan-500 rounded-lg hover:bg-cyan-50 transition-colors">
              List Your Venue
            </a>
            <a href='/SignInPage' className="px-5 py-2 text-sm font-semibold text-white bg-linear-to-r from-cyan-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:scale-105">
              Sign In
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-slate-900" />
            ) : (
              <Menu className="w-6 h-6 text-slate-900" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100 pt-4 space-y-2 animate-in fade-in slide-in-from-top-2">
            <a 
              href="#" 
              className="block px-4 py-3 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50/50 font-medium rounded-lg transition-colors"
            >
              Explore Venues
            </a>
            <a 
              href="#" 
              className="block px-4 py-3 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50/50 font-medium rounded-lg transition-colors"
            >
              Tournaments
            </a>
            <a 
              href="#" 
              className="block px-4 py-3 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50/50 font-medium rounded-lg transition-colors"
            >
              My Bookings
            </a>
            <div className="pt-3 space-y-2 border-t border-slate-100">
              <a href='/ListVenuePage' className="w-full px-4 py-2.5 text-sm font-semibold text-cyan-600 border-2 border-cyan-500 rounded-lg hover:bg-cyan-50 transition-colors">
                List Your Venue
              </a>
              <button className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-cyan-500 to-blue-600 rounded-lg transition-all">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

