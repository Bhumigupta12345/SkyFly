import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Edit3, CheckCircle, Save, XCircle } from 'lucide-react';

function AdminDashboard() {
  const [flights, setFlights] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = () => {
    fetch('http://localhost:8080/api/flights')
      .then(res => res.json())
      .then(data => setFlights(data));
  };

  const handleEditClick = (flight) => {
    setEditingId(flight.id);
    setEditForm(flight);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8080/api/flights/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm)
    })
    .then(res => res.json())
    .then(() => {
      setEditingId(null);
      fetchFlights();
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mt-8"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-secondary">Admin Dashboard</h2>
          <p className="text-muted">Manage flight inventory and adjust statuses in real-time.</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr className="border-b border-glass" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <th className="p-4">Flight</th>
              <th className="p-4">Route</th>
              <th className="p-4">Departure</th>
              <th className="p-4">Price</th>
              <th className="p-4">Seats</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((flight) => (
              <tr key={flight.id} className="border-b border-glass hover:bg-white hover:bg-opacity-5 transition-colors" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                {editingId === flight.id ? (
                  <td colSpan="7" className="p-4">
                    <form className="flex items-center gap-4" onSubmit={handleSaveEdit}>
                      <span className="font-bold">{flight.flightNumber}</span>
                      <input type="number" className="input-field p-1 w-24" value={editForm.price} onChange={e => setEditForm({...editForm, price: e.target.value})} placeholder="Price" />
                      <input type="number" className="input-field p-1 w-24" value={editForm.availableSeats} onChange={e => setEditForm({...editForm, availableSeats: e.target.value})} placeholder="Seats" />
                      <select className="input-field p-1 bg-gray-900" value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})}>
                        <option value="SCHEDULED">SCHEDULED</option>
                        <option value="ON_TIME">ON_TIME</option>
                        <option value="DELAYED">DELAYED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                      <button type="submit" className="btn btn-primary p-2"><Save size={16}/></button>
                      <button type="button" className="btn btn-outline p-2" onClick={handleCancelEdit}><XCircle size={16}/></button>
                    </form>
                  </td>
                ) : (
                  <>
                    <td className="p-4 font-bold">{flight.flightNumber}</td>
                    <td className="p-4">{flight.origin} → {flight.destination}</td>
                    <td className="p-4 text-sm text-muted">{new Date(flight.departureTime).toLocaleString()}</td>
                    <td className="p-4 font-semibold">${flight.price}</td>
                    <td className="p-4">{flight.availableSeats}</td>
                    <td className="p-4">
                      <span className={`status-badge status-${flight.status}`}>{flight.status.replace('_', ' ')}</span>
                    </td>
                    <td className="p-4">
                      <button className="btn btn-outline p-2 text-sm" onClick={() => handleEditClick(flight)}>
                        <Edit3 size={16} /> Edit
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default AdminDashboard;
