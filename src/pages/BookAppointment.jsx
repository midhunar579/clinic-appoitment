import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, User, Phone, FileText, CheckCircle2, ArrowLeft, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { doctors, addAppointment, currentUser } = useApp();

  // Find target doctor or default to first
  const selectedDoctor = doctors.find(d => d.id === doctorId) || doctors[0];

  const defaultSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM'
  ];

  const availableSlots = selectedDoctor?.timeSlots || defaultSlots;

  const [date, setDate] = useState('2026-09-20');
  const [selectedSlot, setSelectedSlot] = useState(availableSlots[0] || '10:00 AM');
  const [patientName, setPatientName] = useState(currentUser?.name || 'John Doe');
  const [phone, setPhone] = useState('+1 (555) 987-6543');
  const [reason, setReason] = useState('Regular medical checkup & consultation');
  const [confirmedApt, setConfirmedApt] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !selectedSlot || !patientName || !phone) {
      alert('Please fill out all required fields.');
      return;
    }

    const newApt = addAppointment({
      patientName,
      patientEmail: currentUser?.email || 'patient@example.com',
      patientPhone: phone,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      date,
      time: selectedSlot,
      reason
    });

    setConfirmedApt(newApt);
  };

  if (confirmedApt) {
    return (
      <div style={{ padding: '4rem 0', backgroundColor: 'var(--gray-50)', minHeight: '80vh' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%', backgroundColor: 'var(--success-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto'
            }}>
              <CheckCircle2 size={40} color="var(--success)" />
            </div>

            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
              Appointment Confirmed!
            </h2>
            <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
              Your appointment request has been submitted successfully. A confirmation email and SMS reminder have been sent.
            </p>

            {/* Summary Box */}
            <div style={{
              backgroundColor: 'var(--gray-50)',
              padding: '1.5rem',
              borderRadius: 'var(--radius)',
              textAlign: 'left',
              marginBottom: '2rem',
              border: '1px solid var(--gray-200)'
            }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                Booking Summary (Ref #{confirmedApt.id})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--gray-700)' }}>
                <div><strong>Doctor:</strong> {confirmedApt.doctorName} ({confirmedApt.specialization})</div>
                <div><strong>Patient:</strong> {confirmedApt.patientName}</div>
                <div><strong>Date & Time:</strong> {confirmedApt.date} at {confirmedApt.time}</div>
                <div><strong>Contact:</strong> {confirmedApt.patientPhone}</div>
                <div><strong>Consultation Fee:</strong> {selectedDoctor.consultationFee}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/patient/appointments" className="btn btn-primary">
                View My Appointments
              </Link>
              <Link to="/doctors" className="btn btn-outline">
                Book Another Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0 5rem 0', backgroundColor: 'var(--gray-50)', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <Link to={`/doctor/${selectedDoctor.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-600)', fontWeight: 600, marginBottom: '1.5rem' }}>
          <ArrowLeft size={18} />
          <span>Back to Doctor Profile</span>
        </Link>

        <div className="card" style={{ padding: '2.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
            Book Consultation
          </h1>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
            Complete the form below to reserve an appointment slot with <strong>{selectedDoctor.name}</strong>.
          </p>

          {/* Doctor Header Banner */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            padding: '1rem 1.25rem',
            backgroundColor: 'var(--primary-light)',
            borderRadius: 'var(--radius)',
            marginBottom: '2rem'
          }}>
            <img
              src={selectedDoctor.avatar}
              alt={selectedDoctor.name}
              style={{ width: 60, height: 60, borderRadius: 'var(--radius)', objectFit: 'cover' }}
            />
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--gray-900)' }}>{selectedDoctor.name}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>{selectedDoctor.specialization}</p>
              <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)', fontWeight: 600 }}>Fee: {selectedDoctor.consultationFee}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Date Selection */}
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} color="var(--primary)" />
                <span>Select Appointment Date</span>
              </label>
              <input
                type="date"
                className="form-control"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            {/* Time Slot Selectable Buttons */}
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={16} color="var(--primary)" />
                <span>Select Time Slot</span>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '0.5rem', marginTop: '0.5rem' }}>
                {availableSlots.map((slot, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setSelectedSlot(slot)}
                    className={`btn ${selectedSlot === slot ? 'btn-primary' : 'btn-outline'}`}
                    style={{ fontSize: '0.875rem', padding: '0.5rem' }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <hr style={{ borderColor: 'var(--gray-200)', margin: '2rem 0' }} />

            {/* Patient Details */}
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1.25rem' }}>
              Patient Information
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Patient Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="var(--gray-400)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  <input
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '40px' }}
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} color="var(--gray-400)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  <input
                    type="tel"
                    className="form-control"
                    style={{ paddingLeft: '40px' }}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Reason for Visit / Symptoms</label>
              <div style={{ position: 'relative' }}>
                <FileText size={18} color="var(--gray-400)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <textarea
                  className="form-control"
                  style={{ paddingLeft: '40px', minHeight: '80px' }}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe your health symptoms or consultation purpose..."
                  required
                />
              </div>
            </div>

            {/* Appointment Summary Card before submitting */}
            <div style={{
              backgroundColor: 'var(--gray-50)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '1.75rem',
              borderLeft: '4px solid var(--primary)'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Appointment Summary
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                Consultation with <strong>{selectedDoctor.name}</strong> on <strong>{date}</strong> at <strong>{selectedSlot}</strong>.
              </p>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
