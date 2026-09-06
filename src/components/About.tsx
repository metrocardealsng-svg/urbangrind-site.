import React from 'react';
import { Leaf, Heart, Coffee } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Coffee,
      title: 'Our Mission',
      description: 'To create a vibrant community space where exceptional coffee meets authentic Nigerian hospitality, fostering connections and celebrating local culture.',
    },
    {
      icon: Heart,
      title: 'Our Vision',
      description: 'To be Abuja\'s premier destination for coffee lovers, known for quality, sustainability, and our commitment to supporting local communities.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We source ethically, support local farmers, use eco-friendly packaging, and minimize waste through responsible business practices.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">About Urban Grind</h2>
          <p className="text-lg text-amber-700 max-w-3xl mx-auto">
            Born from a passion for exceptional coffee and Nigerian culture, Urban Grind Café brings together the best of both worlds in the heart of Abuja.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-4">{value.title}</h3>
              <p className="text-amber-700 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-amber-900 mb-6">Our Story</h3>
            <p className="text-amber-700 mb-4 leading-relaxed">
              Urban Grind Café was founded with a simple belief: that great coffee brings people together. Located in the vibrant Apo Legislative Quarters, we've created a space where busy professionals, students, and coffee enthusiasts can find their perfect cup.
            </p>
            <p className="text-amber-700 mb-4 leading-relaxed">
              Our menu celebrates both international coffee culture and beloved Nigerian favorites like suya, fura, and fresh local juices. Every item is crafted with care, using the finest ingredients and traditional preparation methods.
            </p>
            <p className="text-amber-700 leading-relaxed">
              From our signature blends to our commitment to sustainability, everything we do reflects our love for community, quality, and the rich cultural tapestry of Nigeria.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1833399/pexels-photo-1833399.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coffee preparation"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent rounded-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;