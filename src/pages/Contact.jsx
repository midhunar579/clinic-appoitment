import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting CarePulse. Our patient coordinator will reach out to you shortly!');
  };

  return (
    <div style={{ padding: '4rem 0 5rem 0', backgroundColor: 'var(--gray-50)', minHeight: '85vh' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
            Get in Touch
          </h1>
          <p style={{ color: 'var(--gray-600)' }}>
            Have questions about our clinic, doctors, or services? Send us a message or visit our clinic.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {/* Contact Details Card */}
          <div className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1.5rem' }}>
                Contact Details
              </h3>
              <p style={{ color: 'var(--gray-600)', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Our team is available to assist you with appointment bookings, insurance inquiries, and general medical questions.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={22} color="var(--primary)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)' }}>Clinic Address</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>100 Health Science Blvd, Suite 400, Medical City, NY 10021</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--secondary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={22} color="var(--secondary)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)' }}>Emergency & Desk Line</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>+1 (800) 555-CARE / +1 (555) 234-5678</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={22} color="#b45309" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)' }}>Email Us</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>support@carepulse.com / info@carepulse.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', backgroundColor: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={22} color="var(--accent)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)' }}>Opening Hours</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>Mon - Fri: 08:00 AM - 08:00 PM<br />Sat - Sun: 09:00 AM - 05:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1.5rem' }}>
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input type="text" className="form-control" placeholder="John Doe" required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-control" placeholder="+1 (555) 000-0000" required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-control" style={{ minHeight: '120px' }} placeholder="Write your message or inquiry..." required />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', gap: '0.5rem' }}>
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
