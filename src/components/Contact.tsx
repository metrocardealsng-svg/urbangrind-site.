import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Visit Us</h2>
          <p className="text-lg text-amber-700 max-w-3xl mx-auto">
            Located in the heart of Abuja's Apo Legislative Quarters, we're ready to serve you the perfect cup.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Location</h3>
                <p className="text-amber-700">
                  Apo Legislative Quarters<br />
                  Abuja, FCT<br />
                  Nigeria
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Phone</h3>
                <p className="text-amber-700">+234 806 617 7394</p>
                <a
                  href="https://wa.me/2348066177394"
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  WhatsApp Orders
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Email</h3>
                <p className="text-amber-700">info@urbangrindc.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Opening Hours</h3>
                <div className="text-amber-700 space-y-1">
                  <p>Monday - Friday: 6:00 AM - 9:00 PM</p>
                  <p>Saturday: 7:00 AM - 10:00 PM</p>
                  <p>Sunday: 8:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl shadow-lg overflow-hidden h-96">
              <div className="w-full h-full bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-amber-900 mb-2">Find Us Here</h3>
                  <p className="text-amber-700">Apo Legislative Quarters, Abuja</p>
                  <button className="mt-4 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-200">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-16 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">Send Us a Message</h3>
          <form className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-colors"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-amber-900 mb-2">Subject</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-colors"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-amber-900 mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-colors"
              ></textarea>
            </div>
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-colors duration-200"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;