import React, { useState } from 'react';
import { MapPin, Phone, Clock, ArrowRight, Send, Mail, User, Calendar } from 'lucide-react';
import { PROPERTY_ADDRESS, PROPERTY_PHONE, CHECK_IN, CHECK_OUT } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dates: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry! We will contact you shortly to confirm your reservation.");
    setFormData({ name: '', email: '', phone: '', dates: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Reservation Form Section */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 bg-white flex flex-col">
             <div className="mb-8">
                <span className="text-brand-600 font-bold tracking-wider text-sm uppercase">Get in touch</span>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2 mb-4">Reservation Inquiry</h1>
                <p className="text-gray-500">
                  Fill out the form below to check availability or ask a question. 
                  <br className="hidden md:block" /> For immediate assistance, please call us directly.
                </p>
             </div>
             
             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                        placeholder="+251 ..."
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Preferred Dates (Optional)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                    <input 
                      type="text" 
                      name="dates"
                      value={formData.dates}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                      placeholder="e.g. Dec 10 - Dec 15"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all resize-none"
                    placeholder="Tell us about your stay requirements..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send Inquiry
                </button>
             </form>
          </div>

          {/* Contact Info & Map Section */}
          <div className="w-full lg:w-1/2 bg-gray-900 text-white flex flex-col">
             {/* Map */}
             <div className="h-[300px] lg:h-[400px] w-full bg-gray-800 relative">
               <iframe 
                 width="100%" 
                 height="100%" 
                 id="gmap_canvas" 
                 src="https://maps.google.com/maps?q=Yegna%20Guest%20House%20Addis%20Ababa&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                 frameBorder="0" 
                 scrolling="no" 
                 marginHeight={0} 
                 marginWidth={0}
                 title="Yegna Guest House Map"
                 className="absolute inset-0 w-full h-full filter grayscale-[20%] opacity-90 hover:opacity-100 transition-opacity"
               ></iframe>
             </div>

             {/* Info Cards */}
             <div className="p-8 md:p-12 space-y-8 flex-grow bg-brand-900/50 backdrop-blur-sm">
                <div className="flex gap-4 group">
                   <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-brand-400 shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-all">
                      <MapPin size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Visit Us</h3>
                      <p className="text-gray-300 mb-2 leading-snug">{PROPERTY_ADDRESS}</p>
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PROPERTY_ADDRESS)}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1 text-brand-400 font-semibold hover:text-white text-sm transition-all"
                      >
                        Open in Maps <ArrowRight size={14} />
                      </a>
                   </div>
                </div>

                <div className="flex gap-4 group">
                   <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-brand-400 shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-all">
                      <Phone size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Call Us</h3>
                      <p className="text-gray-300 mb-1 text-sm">24/7 Front Desk Support</p>
                      <a href={`tel:${PROPERTY_PHONE}`} className="text-lg font-bold text-white hover:text-brand-400 transition-colors">{PROPERTY_PHONE}</a>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;