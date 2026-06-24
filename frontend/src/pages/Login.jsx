import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn } from 'lucide-react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock login logic - if admin@aerosync.com, pretend they are admin
    if (email === 'admin@aerosync.com') {
      localStorage.setItem('user', JSON.stringify({ email, role: 'ADMIN' }));
      navigate('/admin');
    } else {
      localStorage.setItem('user', JSON.stringify({ email, role: 'USER' }));
      navigate('/dashboard');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container mt-12 flex justify-center"
    >
      <div className="glass-panel p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white mx-auto mb-4">
            <LogIn size={24} />
          </div>
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="text-muted">Sign in to your AeroSync account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group mb-4">
            <label className="input-label">Email Address</label>
            <input 
              type="email" 
              required 
              className="input-field focus:ring-2" 
              value={email}
              onChange={e => setEmail(e.target.value)} 
              placeholder="e.g. admin@aerosync.com"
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
          <button type="submit" className="btn btn-primary w-full mb-4">Sign In</button>
        </form>

        <div className="text-center text-sm text-muted">
          Don't have an account? <Link to="/register" className="text-primary font-semibold hover:underline">Register here</Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Login;
