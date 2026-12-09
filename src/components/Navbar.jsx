import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, LogOut, Menu, X, Calendar, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const { currentUser, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: 'var(--white)',
      borderBottom: '1px solid var(--gray-200)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px'
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontWeight: 800, fontSize: '1.35rem', color: 'var(--primary)' }}>
          <div style={{
            backgroundColor: 'var(--primary-light)',
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Activity style={{ color: 'var(--primary)', width: 24, height: 24 }} />
          </div>
          <span>Care<span style={{ color: 'var(--secondary)' }}>Pulse</span> Clinic</span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'none', mdDisplay: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-links">
          <Link to="/" style={{ fontWeight: 500, color: 'var(--gray-700)', transition: 'var(--transition)' }}>Home</Link>
          <Link to="/doctors" style={{ fontWeight: 500, color: 'var(--gray-700)' }}>Doctors</Link>
          <Link to="/about" style={{ fontWeight: 500, color: 'var(--gray-700)' }}>About</Link>
          <Link to="/contact" style={{ fontWeight: 500, color: 'var(--gray-700)' }}>Contact</Link>
        </div>

        {/* Auth Buttons or User Profile */}
        <div style={{ display: 'none', mdDisplay: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-auth">
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link 
                to={currentUser.role === 'admin' ? '/admin/dashboard' : currentUser.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard'}
                className="btn btn-outline btn-sm"
                style={{ gap: '0.4rem' }}
              >
                <User size={16} />
                <span>Dashboard ({currentUser.role})</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-danger btn-sm" style={{ gap: '0.4rem' }}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'block' }}
          className="mobile-toggle"
        >
          {mobileMenuOpen ? <X size={26} color="var(--gray-700)" /> : <Menu size={26} color="var(--gray-700)" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: 'var(--white)',
          borderBottom: '1px solid var(--gray-200)',
          padding: '1rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/doctors" onClick={() => setMobileMenuOpen(false)}>Doctors</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          <hr style={{ borderColor: 'var(--gray-200)' }} />
          {currentUser ? (
            <>
              <Link 
                to={currentUser.role === 'admin' ? '/admin/dashboard' : currentUser.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard'}
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-outline"
              >
                Dashboard ({currentUser.role})
              </Link>
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="btn btn-danger">
                Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>Login</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary" style={{ flex: 1 }}>Register</Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 769px) {
          .desktop-links, .desktop-auth { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
