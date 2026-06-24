import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    description: 'Experience the city of light and love. Perfect for romantic getaways.',
    price: '$450'
  },
  {
    id: 2,
    name: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80',
    description: 'Discover the perfect blend of ultramodern and traditional.',
    price: '$850'
  },
  {
    id: 3,
    name: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    description: 'The city that never sleeps awaits your exploration.',
    price: '$299'
  },
  {
    id: 4,
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5f1?auto=format&fit=crop&w=800&q=80',
    description: 'Breathtaking sunsets and iconic blue-domed churches.',
    price: '$550'
  },
  {
    id: 5,
    name: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    description: 'Luxury shopping, ultramodern architecture and lively nightlife.',
    price: '$720'
  },
  {
    id: 6,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    description: 'A paradise of forested volcanic mountains, iconic rice paddies, and beaches.',
    price: '$680'
  }
];

function Destinations() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container mt-8"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Popular Destinations</h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Explore our most sought-after locations and start planning your next unforgettable journey with SkyFly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinations.map((dest, idx) => (
          <motion.div 
            key={dest.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel overflow-hidden group cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <MapPin size={20} className="text-primary" /> {dest.name}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-300">From</div>
                  <div className="text-xl font-bold text-primary">{dest.price}</div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-muted mb-4">{dest.description}</p>
              <button className="btn btn-outline w-full hover:bg-primary hover:text-white transition-colors">
                Search Flights
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Destinations;
