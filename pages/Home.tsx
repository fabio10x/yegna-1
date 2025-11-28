import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Star, MapPin, Phone, CheckCircle, ArrowRight, Calendar, Users, Search } from 'lucide-react';
import Hero from '../components/Hero';
import { PROPERTY_ADDRESS, PROPERTY_PHONE, PRICE_ESTIMATE } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/contact');
  };

  return (
    <>
      {/* Hero Section */}
      <Hero onBookClick={() => navigate('/contact')} />

      {/* Booking Bar - Overlapping Hero */}
      <div className="relative z-20 container mx-auto px-4 -mt-24 mb-12">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto border border-gray-100">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <Calendar size={14} /> Check In
              </label>
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-3"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <Calendar size={14} /> Check Out
              </label>
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-3"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <Users size={14} /> Guests
              </label>
              <select 
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-3"
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
                <option value="family">Family</option>
              </select>
            </div>
            <button 
              type="submit"
              className="w-full text-white bg-brand-600 hover:bg-brand-700 focus:ring-4 focus:ring-brand-300 font-medium rounded-lg text-sm px-5 py-3.5 mr-2 mb-0 transition-all flex items-center justify-center gap-2 h-[46px]"
            >
              <Search size={18} />
              Check Availability
            </button>
          </form>
        </div>
      </div>

      {/* Quick Info Bar */}
      <div className="bg-brand-50 border-b border-brand-100 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-sm md:text-base text-gray-700">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-brand-500 fill-brand-500" />
            <span className="font-semibold">4.8/5 Rating</span>
            <span className="text-gray-400">|</span>
            <span className="underline decoration-gray-300">5 Reviews</span>
          </div>
          <div className="hidden md:block w-1.5 h-1.5 bg-brand-300 rounded-full"></div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand-600" />
            <span>{PROPERTY_ADDRESS}</span>
          </div>
          <div className="hidden md:block w-1.5 h-1.5 bg-brand-300 rounded-full"></div>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-brand-600" />
            <a href={`tel:${PROPERTY_PHONE}`} className="hover:text-brand-700 transition-colors font-medium">{PROPERTY_PHONE}</a>
          </div>
        </div>
      </div>

      {/* Intro Preview */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-bold tracking-widest text-gray-500 mb-4 uppercase">Welcome</div>
            <h2 className="text-4xl font-serif font-bold mb-6 text-gray-900 leading-tight">
              Authentic Ethiopian <br/> Hospitality
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              Located in the vibrant heart of Addis Ababa on Cameroon Street, Yegna Guest House offers a perfect blend of comfort and convenience. Whether you are traveling for business or leisure, our 24-hour service ensures your needs are met at any time.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors group">
              Read More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/569c7d49.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
              alt="Room Interior" 
              className="rounded-2xl shadow-2xl w-full object-cover h-[400px]"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl hidden lg:block max-w-xs border-l-4 border-brand-500">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-8 h-8 text-green-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Guest Favorite</h4>
                  <p className="text-sm text-gray-600">"Excellent service and a very clean environment. The coffee is amazing!"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Book Your Stay</h2>
              <p className="text-gray-300">Best rates available directly through us.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-10 justify-center">
              <div className="bg-white/10 p-6 rounded-2xl border border-white/5 hover:bg-white/15 transition-colors text-center">
                <h3 className="text-brand-400 font-bold mb-2 text-sm uppercase tracking-wider">Starting From</h3>
                <p className="text-3xl font-serif">{PRICE_ESTIMATE}</p>
                <p className="text-sm text-gray-400">per night</p>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl border border-white/5 hover:bg-white/15 transition-colors text-center">
                <h3 className="text-brand-400 font-bold mb-2 text-sm uppercase tracking-wider">Cancellation Policy</h3>
                <p className="text-xl font-serif">Free Cancellation</p>
                <p className="text-sm text-gray-400">on select bookings</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a 
                href={`tel:${PROPERTY_PHONE.replace(/\s/g, '')}`}
                className="w-full md:w-auto px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg hover:shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Call to Book
              </a>
              <Link 
                to="/contact"
                className="w-full md:w-auto px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
              >
                <MapPin size={20} />
                Get Directions
              </Link>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;