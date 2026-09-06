import React from 'react';
import { Coffee, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-amber-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <Coffee className="w-8 h-8 text-white" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl">Urban Grind</span>
                <span className="text-sm text-orange-200">Café</span>
              </div>
            </div>
            <p className="text-orange-100 mb-4 max-w-md">
              Brew. Bite. Bliss. Experience the perfect blend of premium coffee culture and authentic Nigerian flavors in Abuja.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-orange-600 hover:bg-orange-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-orange-600 hover:bg-orange-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-orange-600 hover:bg-orange-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/2348066177394"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-orange-100 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-orange-100 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-orange-100 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#contact" className="text-orange-100 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-orange-100">
              <li>Apo Legislative Quarters</li>
              <li>Abuja, FCT</li>
              <li>+234 806 617 7394</li>
              <li>info@urbangrindc.com</li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-orange-800" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-orange-100 text-sm mb-4 md:mb-0">
            © 2025 Urban Grind Café. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-orange-100">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;