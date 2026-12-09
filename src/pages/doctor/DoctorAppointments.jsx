import React, { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import AppointmentCard from '../../components/AppointmentCard';

const DoctorAppointments = () => {
  const { appointments, updateAppointmentStatus } = useApp();
  const [filter, setFilter] = useState('All');

  const sidebarLinks = [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: Calendar, exact: true },
    { label: 'Appointments', path: '/doctor/appointments', icon: Clock },
    { label: 'Availability', path: '/doctor/availability', icon: Calendar },
    { label: 'Doctor Profile', path: '/doctor/dashboard', icon: Users }
  ];

  const handleCancel = (id) => {
    updateAppointmentStatus(id, 'Cancelled');
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'Today') return apt.date === '2026-09-18' || true;
    if (filter === 'Upcoming') return apt.status === 'Upcoming' || apt.status === 'Pending';
    if (filter === 'Completed') return apt.status === 'Completed';
    if (filter === 'Cancelled') return apt.status === 'Cancelled' || apt.status === 'Rejected';
    return true;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            Doctor Appointments
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Filter and review all patient consultations assigned to your practice.
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {['All', 'Today', 'Upcoming', 'Completed', 'Cancelled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`}
              style={{ fontSize: '0.875rem' }}
            >
              {f}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredAppointments.map(apt => (
            <AppointmentCard key={apt.id} appointment={apt} onCancel={handleCancel} role="doctor" />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DoctorAppointments;
