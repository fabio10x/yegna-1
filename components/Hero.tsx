import React from 'react';
import { Link } from 'react-router-dom';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/28d4125f.jpg?impolicy=resizecrop&rw=1200&ra=fit" 
          alt="Yegna Guest House Spacious Suite" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto pb-20">
        <div className="animate-fade-in-up">
          <span className="inline-block py-1 px-3 border border-brand-300 rounded-full text-brand-200 text-sm font-medium tracking-wider mb-4 bg-black/40 backdrop-blur-sm">
            WELCOME TO ADDIS ABABA
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            Experience Comfort at <br />
            <span className="text-brand-400">Yegna Guest House</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
            Your serene escape on Cameroon Street. Enjoy 24/7 service, exquisite dining, and authentic Ethiopian hospitality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onBookClick}
              className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              Book Your Stay
            </button>
            <Link 
              to="/gallery"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold rounded-lg transition-all duration-300 text-lg flex items-center justify-center"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;