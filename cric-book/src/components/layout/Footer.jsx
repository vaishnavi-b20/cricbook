'use client';

// import Link from 'next/link';
import { Mail, Phone, MapPin,  ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Find Grounds', href: '/venues/mumbai' },
    { name: 'My Bookings', href: '#' },
    { name: 'Tournaments', href: '#' },
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Cancellation Policy', href: '#' },
    { name: 'Refund Policy', href: '#' },
  ];

  const support = [
    { name: 'Help Center', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Report Issue', href: '#' },
  ];

  // const socialLinks = [
    
  //   { icon: Twitter, href: '#', label: 'Twitter' },
    
  //   { icon: Linkedin, href: '#', label: 'LinkedIn' },
  // ];

  return (
    <footer className="bg-linear-to-b from-slate-900 to-slate-950 text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Left Section - Brand & Description */}
          <div className="lg:col-span-2 space-y-4 group">
            <div className="flex items-center gap-3 mb-4 transform group-hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-linear-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 group-hover:shadow-red-500/50 transition-all">
                <span className="text-2xl">🏏</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  <span>Cricbook</span>
                  
                  
                </h3>
              </div>
            </div>
            
            <p className="text-slate-300 leading-relaxed text-sm">
              Cricbook is your ultimate destination for booking premium cricket grounds and turfs. We connect cricket enthusiasts with the best venues in their city. Play cricket anytime, anywhere with seamless booking in seconds.
            </p>

            {/* Social Links */}
            {/* <div className="flex items-center gap-4 pt-4">
              <span className="text-sm font-semibold text-slate-400">Follow us:</span>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-slate-800 hover:bg-linear-to-r hover:from-red-500 hover:to-orange-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-red-500/30"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div> */}
          </div>

          {/* Quick Links */}
          <div className="transform hover:translate-y-1 transition-transform duration-300">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              Quick Links
              <span className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group/link"
                  >
                    <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">•</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="transform hover:translate-y-1 transition-transform duration-300">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              Policies
              <span className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </h4>
            <ul className="space-y-3">
              {policies.map((policy) => (
                <li key={policy.name}>
                  <a
                    href={policy.href}
                    className="text-slate-300 hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group/link"
                  >
                    <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">•</span>
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="transform hover:translate-y-1 transition-transform duration-300">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              Support
              <span className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </h4>
            <ul className="space-y-3">
              {support.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-slate-300 hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group/link"
                  >
                    <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">•</span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact & CTA Section */}
        {/* <div className="bg-linear-to-r from-red-500/10 to-orange-600/10 border border-red-500/20 rounded-xl p-6 mb-12 hover:border-red-500/40 transition-all duration-300">
          <div className="grid md:grid-cols-2 gap-8"> */}
            {/* Contact Info */}
            {/* <div className="space-y-4">
              <h4 className="text-xl font-bold text-white mb-4">Get in Touch</h4>
              
              <div className="flex items-start gap-3 group/contact">
                <Mail className="w-5 h-5 text-red-400 mt-1 group-hover/contact:animate-bounce" />
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <a href="mailto:support@cricbook.com" className="text-white hover:text-red-400 transition-colors">
                    support@cricbook.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group/contact">
                <Phone className="w-5 h-5 text-red-400 mt-1 group-hover/contact:animate-bounce" />
                <div>
                  <p className="text-slate-400 text-sm">Phone</p>
                  <a href="tel:+919876543210" className="text-white hover:text-red-400 transition-colors">
                    +91 9876 543 210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group/contact">
                <MapPin className="w-5 h-5 text-red-400 mt-1 group-hover/contact:animate-bounce" />
                <div>
                  <p className="text-slate-400 text-sm">Office</p>
                  <p className="text-white">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div> */}

            {/* Contact CTA */}
            {/* <div className="flex flex-col justify-center">
              <div className="bg-linear-to-r from-red-500 to-orange-600 rounded-lg p-6 hover:shadow-xl hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105">
                <h5 className="text-white font-bold text-lg mb-2">Need Help?</h5>
                <p className="text-red-100 text-sm mb-4">
                  Our support team is available 24/7 to assist you with any queries.
                </p>
                <button className="w-full bg-white text-red-600 font-bold py-3 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2 group/btn">
                  Contact Support
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div> */}
          {/* </div>
        </div> */}

        {/* Divider */}
        <div className="border-t border-slate-800 pt-6">
          {/* Bottom Info */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center md:text-left">
              <p className="text-slate-400 text-sm">
                © {currentYear} Cricbook. All rights reserved.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
                <span>Made with</span>
                <span className="text-red-500 animate-pulse">❤️</span>
                <span>for Cricket Lovers</span>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm">
                Download the App • iOS & Android
              </p>
            </div>
          </div>

          {/* Security & Trust Badges */}
          <div className="flex justify-center gap-4 pt-4 border-t border-slate-800">
            <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full hover:text-slate-300 transition-colors cursor-default">
              🔒 Secure Payments
            </span>
            <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full hover:text-slate-300 transition-colors cursor-default">
              ✓ Verified Venues
            </span>
            <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full hover:text-slate-300 transition-colors cursor-default">
              🎯 Best Rates Guaranteed
            </span>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        footer {
          position: relative;
          overflow: hidden;
        }

        footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-linear(
            90deg,
            transparent,
            rgba(239, 68, 68, 0.5),
            transparent
          );
        }
      `}</style>
    </footer>
  );
}
