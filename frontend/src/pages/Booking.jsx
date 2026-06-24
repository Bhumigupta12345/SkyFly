import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function Booking() {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passengerName, setPassengerName] = useState('');
  const [email, setEmail] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8080/api/flights/${flightId}`)
      .then(res => res.json())
      .then(data => {
        setFlight(data);
        setLoading(false);
      });
  }, [flightId]);

  const handlePayment = (e) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      fetch('http://localhost:8080/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flightId, passengerName, email })
      })
      .then(res => {
        if(res.ok) {
          setPaymentSuccess(true);
          setProcessing(false);
          setTimeout(() => navigate('/dashboard'), 3000);
        }
      });
    }, 1500);
  };

  if (loading) return <div className="container mt-12 text-center text-xl">Loading flight details...</div>;
  if (!flight) return <div className="container mt-12 text-center text-xl text-red-400">Flight not found.</div>;

  if (paymentSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="container mt-12 flex justify-center"
      >
        <div className="glass-panel p-8 text-center max-w-md w-full">
          <CheckCircle size={64} className="text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-muted mb-4">Your payment was successful and your seat is reserved.</p>
          <p className="text-sm text-primary">Redirecting to your dashboard...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="container mt-8"
    >
      <div className="grid grid-cols-1 md-grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold mb-6">Flight Summary</h2>
          <div className="glass-panel p-6 mb-6">
            <div className="text-xl font-bold mb-2">{flight.origin} to {flight.destination}</div>
            <div className="text-muted mb-4">Flight {flight.flightNumber}</div>
            <div className="flex justify-between border-b border-glass pb-4 mb-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <div>Departure: <span className="font-semibold text-white">{new Date(flight.departureTime).toLocaleString()}</span></div>
              <div>Arrival: <span className="font-semibold text-white">{new Date(flight.arrivalTime).toLocaleString()}</span></div>
            </div>
            <div className="flex justify-between items-center text-2xl font-bold">
              <span>Total Price</span>
              <span className="text-primary">${flight.price}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Passenger & Payment</h2>
          <form className="glass-panel p-6" onSubmit={handlePayment}>
            <div className="input-group mb-4">
              <label className="input-label">Full Name</label>
              <input type="text" required className="input-field" value={passengerName} onChange={e => setPassengerName(e.target.value)} />
            </div>
            <div className="input-group mb-6">
              <label className="input-label">Email Address (for Dashboard)</label>
              <input type="email" required className="input-field" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div className="p-4 bg-black bg-opacity-30 rounded-xl mb-6 border border-glass" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-2 mb-4 font-semibold"><CreditCard size={18}/> Payment Details (Mock)</div>
              <div className="input-group mb-4">
                <input type="text" className="input-field" placeholder="Card Number (Any 16 digits)" required minLength="16" maxLength="16" />
              </div>
              <div className="flex gap-4">
                <input type="text" className="input-field w-1/2" placeholder="MM/YY" required />
                <input type="text" className="input-field w-1/2" placeholder="CVC" required />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={processing}>
              {processing ? 'Processing Payment...' : `Pay $${flight.price} securely`}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default Booking;
