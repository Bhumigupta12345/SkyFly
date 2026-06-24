import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

function Home() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (origin && destination) {
      navigate(`/search?origin=${origin}&destination=${destination}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container"
    >
      <div className="hero">
        <h1 className="text-5xl font-bold hero-title">Experience the World, Seamlessly</h1>
        <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
          Book flights with real-time tracking, seamless payment integration, and a beautiful dashboard to manage your inventory.
        </p>

        <form onSubmit={handleSearch} className="glass-panel p-6 max-w-4xl mx-auto grid grid-cols-1 md-grid-cols-3 gap-4 text-left">
          <div className="input-group">
            <label className="input-label flex items-center gap-2"><MapPin size={16} /> From</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. New York" 
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label flex items-center gap-2"><MapPin size={16} /> To</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. London" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <button type="submit" className="btn btn-primary w-full" style={{ height: '50px' }}>
              <Search size={20} />
              Search Flights
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

export default Home;
