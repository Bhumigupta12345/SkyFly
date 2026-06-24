import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

function SearchResults() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const origin = queryParams.get('origin') || '';
    const destination = queryParams.get('destination') || '';
    
    let url = 'http://localhost:8080/api/flights';
    if (origin && destination) {
      url += `?origin=${origin}&destination=${destination}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setFlights(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch flights", err);
        setLoading(false);
      });
  }, [location]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="container mt-8"
    >
      <h2 className="text-3xl font-bold mb-8">Available Flights</h2>
      
      {loading ? (
        <div className="text-center p-8"><div className="text-xl text-muted">Loading flights...</div></div>
      ) : flights.length === 0 ? (
        <div className="glass-panel p-8 text-center text-muted">No flights found matching your criteria. Try adjusting your search.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {flights.map((flight, idx) => (
            <motion.div 
              key={flight.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 flight-card flex flex-col md-flex-col justify-between"
            >
              <div className="flex justify-between items-center w-full mb-4">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-2xl font-bold">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                    <div className="text-muted">{flight.origin}</div>
                  </div>
                  <ArrowRight className="text-muted mx-4" />
                  <div>
                    <div className="text-2xl font-bold">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                    <div className="text-muted">{flight.destination}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary flex items-center justify-end"><DollarSign size={20}/>{flight.price}</div>
                  <div className="text-sm text-muted">{flight.availableSeats} seats left</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center w-full border-t border-glass pt-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex gap-4 items-center">
                  <span className="font-bold">{flight.flightNumber}</span>
                  <span className={`status-badge status-${flight.status}`}>{flight.status.replace('_', ' ')}</span>
                  <span className="text-sm text-muted flex items-center gap-1"><Clock size={14}/> {new Date(flight.departureTime).toLocaleDateString()}</span>
                </div>
                <button className="btn btn-primary" onClick={() => navigate(`/book/${flight.id}`)}>
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default SearchResults;
