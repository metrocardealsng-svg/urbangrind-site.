import React from 'react';
import { MessageCircle, Coffee } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Logo */}
            <div className="flex justify-center lg:justify-start items-center space-x-3 mb-8">
              <div className="relative">
                <Coffee className="w-16 h-16 text-amber-900" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center">
                  <div className="w-4 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-4xl font-bold text-amber-900">Urban Grind</h1>
                <span className="text-xl text-amber-700">Café</span>
              </div>
            </div>

            {/* Slogan */}
            <h2 className="text-2xl md:text-3xl font-semibold text-amber-900 mb-4">
              Brew. Bite. Bliss.
            </h2>
            
            <p className="text-lg text-amber-700 mb-8 max-w-lg mx-auto lg:mx-0">
              Experience the perfect blend of premium coffee culture and authentic Nigerian flavors in the heart of Abuja.
            </p>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/2348066177394"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-900 to-orange-600 rounded-2xl shadow-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1833769/pexels-photo-1833769.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Urban Grind Café Interior"
                className="w-full h-96 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-bold text-amber-900">Premium Coffee</p>
                  <p className="text-sm text-amber-700">Locally Roasted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;