import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Calendar, ShieldCheck, Mail, Phone, Award, MapPin, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useApp();

  const doctor = doctors.find(d => d.id === id) || doctors[0];

  if (!doctor) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Doctor Profile Not Found</h2>
        <Link to="/doctors" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Doctors</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0 5rem 0', backgroundColor: 'var(--gray-50)', minHeight: '85vh' }}>
      <div className="container">
        {/* Back Link */}
        <Link to="/doctors" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-600)', fontWeight: 600, marginBottom: '1.5rem' }}>
          <ArrowLeft size={18} />
          <span>Back to All Doctors</span>
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {/* Main Doctor Info Card */}
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <img
                src={doctor.avatar}
                alt={doctor.name}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 'var(--radius)',
                  objectFit: 'cover',
                  border: '3px solid var(--primary-light)'
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>{doctor.name}</h1>
                  <span className={`badge ${doctor.available ? 'badge-available' : 'badge-cancelled'}`}>
                    {doctor.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
                <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>
                  {doctor.specialization}
                </p>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                  {doctor.qualification}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.75rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Star size={16} color="#f59e0b" fill="#f59e0b" />
                    <span style={{ fontWeight: 700 }}>{doctor.rating}</span>
                    <span style={{ color: 'var(--gray-500)' }}>({doctor.reviewsCount} reviews)</span>
                  </div>
                  <span style={{ color: 'var(--gray-300)' }}>|</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--gray-600)' }}>
                    <Award size={16} color="var(--secondary)" />
                    <span>{doctor.experience} Experience</span>
                  </div>
                </div>
              </div>
            </div>

            <hr style={{ borderColor: 'var(--gray-200)', marginBottom: '1.75rem' }} />

            {/* About Doctor */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
                About {doctor.name}
              </h3>
              <p style={{ color: 'var(--gray-700)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                {doctor.about}
              </p>
            </div>

            {/* Contact Details */}
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                Contact & Location
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--gray-700)', fontSize: '0.9rem' }}>
                  <Mail size={18} color="var(--primary)" />
                  <span>{doctor.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--gray-700)', fontSize: '0.9rem' }}>
                  <Phone size={18} color="var(--primary)" />
                  <span>{doctor.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation & Schedule Sidebar Card */}
          <div>
            <div className="card" style={{ padding: '2rem', position: 'sticky', top: '90px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1.25rem' }}>
                Consultation Info
              </h3>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span style={{ color: 'var(--gray-600)' }}>Consultation Fee</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>{doctor.consultationFee}</span>
              </div>

              {/* Available Days */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={16} color="var(--primary)" />
                  <span>Available Working Days</span>
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {doctor.availableDays.map((day, idx) => (
                    <span key={idx} style={{
                      backgroundColor: 'var(--gray-100)',
                      padding: '0.3rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--gray-700)'
                    }}>
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              {/* Time Slots Preview */}
              <div style={{ marginBottom: '2rem' }}>
                <label className="form-label" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={16} color="var(--primary)" />
                  <span>Available Time Slots</span>
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {doctor.timeSlots.map((slot, idx) => (
                    <span key={idx} style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      padding: '0.3rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}>
                      {slot}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/book-appointment/${doctor.id}`}
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
