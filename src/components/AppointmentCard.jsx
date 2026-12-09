import React from 'react';
import { Calendar, Clock, User, FileText, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

const AppointmentCard = ({ appointment, onCancel, role = 'patient' }) => {
  const {
    id,
    patientName,
    doctorName,
    specialization,
    date,
    time,
    reason,
    status
  } = appointment;

  const getStatusBadge = (statusStr) => {
    switch (statusStr.toLowerCase()) {
      case 'upcoming':
      case 'pending':
        return <span className="badge badge-upcoming"><Clock size={12} /> {statusStr}</span>;
      case 'completed':
        return <span className="badge badge-completed"><CheckCircle2 size={12} /> Completed</span>;
      case 'cancelled':
      case 'rejected':
        return <span className="badge badge-cancelled"><XCircle size={12} /> {statusStr}</span>;
      default:
        return <span className="badge">{statusStr}</span>;
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gray-400)', letterSpacing: '0.5px' }}>
            ID: #{id}
          </span>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gray-900)', marginTop: '0.2rem' }}>
            {role === 'doctor' ? `Patient: ${patientName}` : doctorName}
          </h4>
          {role !== 'doctor' && (
            <p style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600 }}>{specialization}</p>
          )}
        </div>
        <div>
          {getStatusBadge(status)}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '0.75rem',
        padding: '0.75rem',
        backgroundColor: 'var(--gray-50)',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.85rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-700)' }}>
          <Calendar size={16} color="var(--primary)" />
          <span>{date}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-700)' }}>
          <Clock size={16} color="var(--secondary)" />
          <span>{time}</span>
        </div>
      </div>

      {reason && (
        <div style={{ fontSize: '0.85rem', color: 'var(--gray-600)', display: 'flex', gap: '0.5rem' }}>
          <FileText size={16} color="var(--gray-400)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span><strong>Reason:</strong> {reason}</span>
        </div>
      )}

      {(status === 'Upcoming' || status === 'Pending') && onCancel && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
          <button
            onClick={() => onCancel(id)}
            className="btn btn-outline btn-sm"
            style={{ color: 'var(--danger)', borderColor: 'var(--danger-light)' }}
          >
            Cancel Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;
