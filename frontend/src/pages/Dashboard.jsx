import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

function Dashboard() {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLookup = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    fetch(`http://localhost:8080/api/bookings?email=${email}`)
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setHasSearched(true);
        setLoading(false);
      });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="container mt-8"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold">Your Dashboard</h2>
          <p className="text-muted mt-2">Manage your inventory and track flight statuses.</p>
        </div>
      </div>

      <div className="glass-panel p-6 mb-8 max-w-xl">
        <h3 className="text-xl font-bold mb-4">Lookup Bookings</h3>
        <form onSubmit={handleLookup} className="flex gap-4">
          <input 
            type="email" 
            className="input-field flex-grow" 
            placeholder="Enter your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="btn btn-primary"><Search size={18}/> Find Trips</button>
        </form>
      </div>

      {loading && <div className="text-muted">Loading your trips...</div>}

      {hasSearched && !loading && (
        <div>
          <h3 className="text-2xl font-bold mb-6">Upcoming Trips ({bookings.length})</h3>
          {bookings.length === 0 ? (
            <div className="text-muted p-4 glass-panel inline-block">No bookings found for {email}.</div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {bookings.map((booking, idx) => (
                <div key={booking.id} className="glass-panel p-6 border-l-4" style={{ borderLeftColor: booking.status === 'CONFIRMED' ? '#4ade80' : '#facc15' }}>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-primary font-bold mb-1">Booking #{booking.id}</div>
                      <div className="text-xl font-bold">{booking.flight.origin} to {booking.flight.destination}</div>
                      <div className="text-muted text-sm mt-1">Passenger: {booking.passengerName}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{booking.flight.flightNumber}</div>
                      <span className={`status-badge status-${booking.flight.status} mt-2 inline-block`}>Flight: {booking.flight.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default Dashboard;
