import React, { useState } from 'react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Coffee');

  const categories = ['Coffee', 'Local Favorites', 'Beverages', 'Pastries'];

  const menuItems = {
    Coffee: [
      { name: 'Urban Espresso', price: '₦1,500', description: 'Rich, bold espresso with local honey' },
      { name: 'Abuja Americano', price: '₦1,800', description: 'Smooth americano with Nigerian coffee beans' },
      { name: 'Cappuccino Delight', price: '₦2,200', description: 'Creamy cappuccino with artisanal foam art' },
      { name: 'Mocha Supreme', price: '₦2,500', description: 'Chocolate-infused coffee with whipped cream' },
      { name: 'Cold Brew Classic', price: '₦2,000', description: '12-hour cold brew served over ice' },
      { name: 'Ginger Coffee', price: '₦2,300', description: 'Coffee infused with fresh Nigerian ginger' },
    ],
    'Local Favorites': [
      { name: 'Suya Platter', price: '₦3,500', description: 'Spiced grilled meat with traditional sides' },
      { name: 'Chicken Shawarma', price: '₦2,800', description: 'Wrapped in fresh pita with vegetables' },
      { name: 'Beef Shawarma', price: '₦3,200', description: 'Tender beef with special sauce' },
      { name: 'Fura da Nono', price: '₦1,200', description: 'Traditional millet drink with fresh milk' },
      { name: 'Spiced Plantain', price: '₦1,500', description: 'Perfectly seasoned and grilled' },
      { name: 'Meat Pie', price: '₦800', description: 'Homemade with seasoned beef filling' },
    ],
    Beverages: [
      { name: 'Mango Smoothie', price: '₦2,000', description: 'Fresh mango with yogurt and honey' },
      { name: 'Pineapple Ginger', price: '₦1,800', description: 'Refreshing tropical blend' },
      { name: 'Watermelon Juice', price: '₦1,500', description: 'Fresh squeezed and chilled' },
      { name: 'Orange Carrot', price: '₦1,700', description: 'Vitamin-rich power drink' },
      { name: 'Zobo Special', price: '₦1,200', description: 'Hibiscus tea with spices and fruits' },
      { name: 'Chapman', price: '₦2,200', description: 'Nigerian cocktail with fruits and spices' },
    ],
    Pastries: [
      { name: 'Croissant', price: '₦1,000', description: 'Buttery, flaky French pastry' },
      { name: 'Chocolate Muffin', price: '₦1,200', description: 'Rich chocolate with chocolate chips' },
      { name: 'Banana Bread', price: '₦900', description: 'Homemade with ripe bananas' },
      { name: 'Scone', price: '₦800', description: 'Traditional with jam and cream' },
      { name: 'Doughnut', price: '₦600', description: 'Fresh glazed or filled varieties' },
      { name: 'Pound Cake', price: '₦1,500', description: 'Dense, moist cake slice' },
    ],
  };

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Our Menu</h2>
          <p className="text-lg text-amber-700 max-w-3xl mx-auto">
            Discover our carefully curated selection of premium coffees, local favorites, and fresh pastries.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-100 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-amber-900">{item.name}</h3>
                <span className="text-orange-600 font-bold text-lg">{item.price}</span>
              </div>
              <p className="text-amber-700 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* WhatsApp Order Button */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/2348066177394"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <span>Order Now via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;