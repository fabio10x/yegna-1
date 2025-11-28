import React from 'react';
import { Wifi, Tv, User } from 'lucide-react';
import { IMAGES } from '../constants';

const Rooms: React.FC = () => {
  const roomImages = IMAGES.filter(img => img.category === 'room');

  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Our Rooms</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Relax in our spacious, well-appointed rooms designed for your ultimate comfort.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {roomImages.map((image, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={image.url} 
                alt={image.alt} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-brand-700 shadow-sm">
                Available
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold font-serif mb-2">{image.alt}</h3>
              <p className="text-gray-500 text-sm mb-4">
                A perfect blend of style and substance, featuring comfortable bedding and modern amenities.
              </p>
              <div className="flex gap-4 border-t border-gray-100 pt-4 text-gray-500 text-sm">
                <div className="flex items-center gap-1"><Wifi size={16} /> Free WiFi</div>
                <div className="flex items-center gap-1"><User size={16} /> Sleeps 2</div>
                <div className="flex items-center gap-1"><Tv size={16} /> TV</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;