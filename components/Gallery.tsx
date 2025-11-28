import React, { useState } from 'react';
import { IMAGES } from '../constants';
import { PropertyImage } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'room' | 'common' | 'dining'>('all');

  const filteredImages = filter === 'all' 
    ? IMAGES 
    : IMAGES.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Our Spaces</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Explore the cozy interiors and inviting atmosphere of Yegna Guest House.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'room', label: 'Rooms' },
            { id: 'common', label: 'Common Areas' },
            { id: 'dining', label: 'Dining' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.id 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image: PropertyImage, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-xl bg-gray-200 aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <img 
                src={image.url} 
                alt={image.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
