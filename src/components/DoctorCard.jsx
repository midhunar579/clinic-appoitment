import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Calendar, CheckCircle2 } from 'lucide-react';

const DoctorCard = ({ doctor }) => {
  const {
    id,
    name,
    specialization,
    experience,
    rating,
    reviewsCount,
    consultationFee,
    available,
    avatar
  } = doctor;

  return (
    <div className="card" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      {/* Availability Pill */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
        <span className={`badge ${available ? 'badge-available' : 'badge-cancelled'}`}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: available ? '#10b981' : '#ef4444',
            display: 'inline-block'
          }}></span>
          {available ? 'Available Today' : 'Unavailable'}
        </span>
      </div>

      <div>
        {/* Doctor Header */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
          <img
            src={avatar}
            alt={name}
            style={{
              width: '72px',
              height: '72px',
              borderRadius: 'var(--radius)',
              objectFit: 'cover',
              border: '2px solid var(--primary-light)'
            }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/150?text=Doctor';
            }}
          />
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--gray-900)' }}>{name}</h3>
            <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>{specialization}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem', fontSize: '0.85rem', color: 'var(--gray-600)' }}>
              <Star size={14} color="#f59e0b" fill="#f59e0b" />
              <span style={{ fontWeight: 700, color: 'var(--gray-800)' }}>{rating}</span>
              <span>({reviewsCount} reviews)</span>
            </div>
          </div>
        </div>

        {/* Doctor Details */}
        <div style={{
          backgroundColor: 'var(--gray-50)',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          fontSize: '0.85rem',
          color: 'var(--gray-700)'
        }}>
          <div>
            <span style={{ color: 'var(--gray-500)', display: 'block', fontSize: '0.75rem' }}>Experience</span>
            <span style={{ fontWeight: 600 }}>{experience}</span>
          </div>
          <div style={{ borderLeft: '1px solid var(--gray-200)', paddingLeft: '1rem' }}>
            <span style={{ color: 'var(--gray-500)', display: 'block', fontSize: '0.75rem' }}>Consultation Fee</span>
            <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{consultationFee}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        <Link to={`/doctor/${id}`} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
          View Profile
        </Link>
        <Link to={`/book-appointment/${id}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
          Book Appointment
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
