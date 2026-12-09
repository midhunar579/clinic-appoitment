import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle2, XCircle, User, PlusCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import AISymptomAssistant from '../../components/AISymptomAssistant';

const PatientDashboard = () => {
  const { appointments, updateAppointmentStatus, currentUser } = useApp();

  const sidebarLinks = [
    { label: 'Dashboard', path: '/patient/dashboard', icon: Calendar, exact: true },
    { label: 'My Appointments', path: '/patient/appointments', icon: Clock },
    { label: 'Find Doctors', path: '/doctors', icon: User },
    { label: 'My Profile', path: '/patient/profile', icon: User }
  ];

  // Filter patient appointments (matching mock user email or showing all for demo)
  const patientAppointments = appointments.filter(a => a.patientEmail === currentUser?.email || a.patientName === currentUser?.name || true);

  const upcomingCount = patientAppointments.filter(a => a.status === 'Upcoming' || a.status === 'Pending').length;
  const completedCount = patientAppointments.filter(a => a.status === 'Completed').length;
  const cancelledCount = patientAppointments.filter(a => a.status === 'Cancelled' || a.status === 'Rejected').length;

  const upcomingAppointments = patientAppointments.filter(a => a.status === 'Upcoming' || a.status === 'Pending');

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      updateAppointmentStatus(id, 'Cancelled');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        {/* Top welcome banner */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
              Welcome Back, {currentUser?.name || 'Patient'} 👋
            </h1>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
              Here is your healthcare schedule overview and upcoming consultations.
            </p>
          </div>
          <Link to="/doctors" className="btn btn-primary" style={{ gap: '0.4rem' }}>
            <PlusCircle size={18} />
            <span>Book New Appointment</span>
          </Link>
        </div>

        {/* Dashboard Stat Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2.5rem'
        }}>
          <StatCard title="Upcoming Appointments" value={upcomingCount} icon={Calendar} color="var(--primary)" bg="var(--primary-light)" />
          <StatCard title="Completed Consultations" value={completedCount} icon={CheckCircle2} color="var(--secondary)" bg="var(--secondary-light)" />
          <StatCard title="Cancelled Appointments" value={cancelledCount} icon={XCircle} color="var(--danger)" bg="var(--danger-light)" />
        </div>

        {/* AI Symptom Assistant */}
        <AISymptomAssistant />

        {/* Upcoming Appointments Section */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)' }}>
              Upcoming Consultations
            </h2>
            <Link to="/patient/appointments" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
              View All
            </Link>
          </div>

          {upcomingAppointments.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {upcomingAppointments.map(apt => (
                <AppointmentCard key={apt.id} appointment={apt} onCancel={handleCancel} role="patient" />
              ))}
            </div>
          ) : (
            <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--gray-500)' }}>
              <p>No upcoming appointments scheduled right now.</p>
              <Link to="/doctors" className="btn btn-outline" style={{ marginTop: '1rem' }}>
                Browse Doctors & Book Slot
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
