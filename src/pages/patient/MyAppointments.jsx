import React, { useState } from 'react';
import { Calendar, Clock, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import AppointmentCard from '../../components/AppointmentCard';

const MyAppointments = () => {
  const { appointments, updateAppointmentStatus, currentUser } = useApp();
  const [activeTab, setActiveTab] = useState('Upcoming');

  const sidebarLinks = [
    { label: 'Dashboard', path: '/patient/dashboard', icon: Calendar, exact: true },
    { label: 'My Appointments', path: '/patient/appointments', icon: Clock },
    { label: 'Find Doctors', path: '/doctors', icon: User },
    { label: 'My Profile', path: '/patient/profile', icon: User }
  ];

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      updateAppointmentStatus(id, 'Cancelled');
    }
  };

  // Filter based on active tab
  const filteredAppointments = appointments.filter(apt => {
    if (activeTab === 'Upcoming') return apt.status === 'Upcoming' || apt.status === 'Pending';
    if (activeTab === 'Completed') return apt.status === 'Completed';
    if (activeTab === 'Cancelled') return apt.status === 'Cancelled' || apt.status === 'Rejected';
    return true;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            My Appointments
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Review past, current, and cancelled medical consultation records.
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          borderBottom: '1px solid var(--gray-200)',
          marginBottom: '2rem'
        }}>
          {['Upcoming', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.75rem 1.25rem',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: 'none',
                borderBottom: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent',
                color: activeTab === tab ? 'var(--primary)' : 'var(--gray-600)',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              {tab} Appointments
            </button>
          ))}
        </div>

        {/* List Content */}
        {filteredAppointments.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredAppointments.map(apt => (
              <AppointmentCard key={apt.id} appointment={apt} onCancel={handleCancel} role="patient" />
            ))}
          </div>
        ) : (
          <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--gray-500)' }}>
            <p>No {activeTab.toLowerCase()} appointments found.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyAppointments;
