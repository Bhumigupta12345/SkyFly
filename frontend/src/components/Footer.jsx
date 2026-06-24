import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, MessageCircle } from 'lucide-react';

function Footer() {
  return (
    <footer className="glass-panel mt-16 rounded-none border-x-0 border-b-0 py-12">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-bold tracking-tighter mb-4">
            <span>Sky<span className="text-primary">Fly</span></span>
          </div>
          <p className="text-muted mb-6">
            Elevating your travel experience. Book flights effortlessly and explore the world with unparalleled comfort and reliability.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted hover:text-white transition-colors"><Globe size={20} /></a>
            <a href="#" className="text-muted hover:text-white transition-colors"><MessageCircle size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4">Explore</h4>
          <ul className="space-y-2">
            <li><Link to="/destinations" className="text-muted hover:text-primary transition-colors">Destinations</Link></li>
            <li><Link to="/offers" className="text-muted hover:text-primary transition-colors">Offers & Deals</Link></li>
            <li><Link to="/" className="text-muted hover:text-primary transition-colors">Search Flights</Link></li>
            <li><Link to="/dashboard" className="text-muted hover:text-primary transition-colors">Manage Booking</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4">Information</h4>
          <ul className="space-y-2">
            <li><Link to="/support" className="text-muted hover:text-primary transition-colors">Support Center</Link></li>
            <li><Link to="/support" className="text-muted hover:text-primary transition-colors">Baggage Policy</Link></li>
            <li><a href="#" className="text-muted hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-muted hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4">Newsletter</h4>
          <p className="text-muted mb-4">Subscribe for the latest offers and travel inspiration.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="input-field rounded-r-none border-r-0"
              required
            />
            <button type="submit" className="btn btn-primary rounded-l-none flex items-center justify-center p-3">
              <Mail size={18} />
            </button>
          </form>
        </div>
      </div>
      
      <div className="container mt-12 pt-8 border-t border-glass text-center text-muted" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <p>&copy; {new Date().getFullYear()} SkyFly Airlines. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
