import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin, Heart, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--gray-900)', color: 'var(--gray-300)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontWeight: 800, fontSize: '1.4rem', color: 'var(--white)', marginBottom: '1.25rem' }}>
              <div style={{ backgroundColor: 'var(--primary)', padding: '0.4rem', borderRadius: 'var(--radius-sm)', display: 'flex' }}>
                <Activity size={24} color="#ffffff" />
              </div>
              <span>CarePulse</span>
            </div>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Providing world-class healthcare with top specialists, modern diagnostic equipment, and instant online appointment scheduling.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--white)', fontSize: '1.1rem', marginBottom: '1.25rem', fontWeight: 700 }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/" style={{ color: 'var(--gray-400)' }}>Home</Link></li>
              <li><Link to="/doctors" style={{ color: 'var(--gray-400)' }}>Our Doctors</Link></li>
              <li><Link to="/about" style={{ color: 'var(--gray-400)' }}>About CarePulse</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--gray-400)' }}>Contact Us</Link></li>
              <li><Link to="/login" style={{ color: 'var(--gray-400)' }}>Patient Portal</Link></li>
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 style={{ color: 'var(--white)', fontSize: '1.1rem', marginBottom: '1.25rem', fontWeight: 700 }}>Specialties</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--gray-400)' }}>
              <li>Cardiology</li>
              <li>General Medicine</li>
              <li>Dermatology & Skin</li>
              <li>Orthopedics & Joint</li>
              <li>Pediatrics & Child Health</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ color: 'var(--white)', fontSize: '1.1rem', marginBottom: '1.25rem', fontWeight: 700 }}>Contact Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--gray-400)', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <MapPin size={18} color="var(--primary)" />
                <span>100 Health Science Blvd, Medical City, NY 10021</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} color="var(--primary)" />
                <span>+1 (800) 555-CARE (2273)</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} color="var(--primary)" />
                <span>support@carepulse.com</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--gray-800)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.875rem',
          color: 'var(--gray-500)'
        }}>
          <p>© {new Date().getFullYear()} CarePulse Clinic Appointment System. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Built with <Heart size={14} color="var(--danger)" fill="var(--danger)" /> for better patient care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
