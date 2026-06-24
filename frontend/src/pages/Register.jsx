import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Mock register logic
    localStorage.setItem('user', JSON.stringify({ email, name, role: 'USER' }));
    navigate('/dashboard');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="container mt-12 flex justify-center"
    >
      <div className="glass-panel p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white mx-auto mb-4">
            <UserPlus size={24} />
          </div>
          <h2 className="text-2xl font-bold">Create Account</h2>
          <p className="text-muted">Join AeroSync for a seamless experience</p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="input-group mb-4">
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              required 
              className="input-field" 
              value={name}
              onChange={e => setName(e.target.value)} 
              placeholder="John Doe"
            />
          </div>
          <div className="input-group mb-4">
            <label className="input-label">Email Address</label>
            <input 
              type="email" 
              required 
              className="input-field" 
              value={email}
              onChange={e => setEmail(e.target.value)} 
              placeholder="john@example.com"
            />
          </div>
          <div className="input-group mb-6">
            <label className="input-label">Password</label>
            <input 
              type="password" 
              required 
              className="input-field" 
              value={password}
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full mb-4" style={{ background: 'linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--primary)))' }}>
            Register
          </button>
        </form>

        <div className="text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Sign In</Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Register;
