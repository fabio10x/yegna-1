import React from 'react';
import { CheckCircle } from 'lucide-react';
import { AMENITIES } from '../constants';

const About: React.FC = () => {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">About Yegna Guest House</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            A sanctuary in the bustle of Addis Ababa, where Ethiopian tradition meets modern comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <img 
            src="https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/98a92f3a.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
            alt="Lobby" 
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-serif font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Situated on the lively Cameroon Street, Yegna Guest House was established to provide travelers with a home away from home. We pride ourselves on offering a personalized experience that larger hotels simply cannot match.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From our 24/7 front desk service to our carefully curated coffee shop, every detail is designed to make your stay memorable.
            </p>
          </div>
        </div>

        <div className="bg-brand-50 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-serif font-bold text-center mb-10">Amenities & Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMENITIES.map((amenity, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="p-3 bg-brand-100 text-brand-600 rounded-full">
                  {amenity.icon}
                </div>
                <span className="font-medium text-gray-800 text-lg">{amenity.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;