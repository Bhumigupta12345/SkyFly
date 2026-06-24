import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Plane, User, LayoutDashboard, Settings, LogOut } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Listen for storage changes if in same tab (or just check on mount and path change)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold" style={{ color: 'white', textDecoration: 'none' }}>
          <Plane className="text-primary" />
          <span>Sky<span className="text-primary">Fly</span></span>
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link to="/destinations" className={`nav-link ${isActive('/destinations')}`}>Destinations</Link>
          <Link to="/offers" className={`nav-link ${isActive('/offers')}`}>Offers</Link>
          <Link to="/support" className={`nav-link ${isActive('/support')}`}>Support</Link>
          <Link to="/" className={`nav-link ${isActive('/')}`}>Search Flights</Link>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className={`nav-link ${isActive('/admin')} flex items-center gap-2 text-secondary font-bold`}>
              <Settings size={18} />
              Admin
            </Link>
          )}
          {user && (
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')} flex items-center gap-2`}>
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
          )}
          
          {user ? (
            <div className="flex items-center gap-4 ml-4">
              <div className="text-sm text-muted">Hi, {user.email.split('@')[0]}</div>
              <button onClick={handleLogout} className="btn btn-outline p-2" title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary ml-4">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
