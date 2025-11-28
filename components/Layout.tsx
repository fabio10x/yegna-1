import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROPERTY_ADDRESS, PROPERTY_PHONE } from '../constants';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-200 flex flex-col">
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl group-hover:bg-brand-700 transition-colors">
                Y
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-gray-900">
                Yegna<span className="text-brand-600">.</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className={`font-medium transition-colors ${
                    location.pathname === link.path 
                      ? 'text-brand-600' 
                      : 'text-gray-600 hover:text-brand-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact"
                className="bg-gray-900 hover:bg-brand-600 text-white px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className={`px-4 py-2 rounded-lg font-medium ${
                    location.pathname === link.path 
                      ? 'bg-brand-50 text-brand-600' 
                      : 'text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="bg-brand-600 text-white px-4 py-3 rounded-lg font-medium text-center">
                Book Your Stay
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-600 rounded flex items-center justify-center text-white font-serif font-bold text-lg">
                  Y
                </div>
                <span className="font-serif font-bold text-lg text-gray-900">Yegna.</span>
              </div>
              <p className="text-gray-500 max-w-sm">
                Your home away from home in Addis Ababa. Experience comfort, culture, and convenience.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li>{PROPERTY_ADDRESS}</li>
                <li>{PROPERTY_PHONE}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Links</h4>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li><Link to="/about" className="hover:text-brand-600">About Us</Link></li>
                <li><Link to="/rooms" className="hover:text-brand-600">Rooms</Link></li>
                <li><Link to="/gallery" className="hover:text-brand-600">Gallery</Link></li>
                <li><Link to="/contact" className="hover:text-brand-600">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Yegna Guest House. All rights reserved.</p>
            <div className="flex gap-4">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;