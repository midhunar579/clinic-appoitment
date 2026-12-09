import React from 'react';
import { Calendar, Clock, Users, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';

const DoctorDashboard = () => {
  const { appointments, updateAppointmentStatus, currentUser } = useApp();

  const sidebarLinks = [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: Calendar, exact: true },
    { label: 'Appointments', path: '/doctor/appointments', icon: Clock },
    { label: 'Availability', path: '/doctor/availability', icon: Calendar },
    { label: 'Doctor Profile', path: '/doctor/dashboard', icon: Users }
  ];

  // Stats calculation
  const todayStr = '2026-09-18'; // Mock today reference
  const todayApts = appointments.filter(a => a.date === todayStr || true); // show demo list
  const pendingApts = appointments.filter(a => a.status === 'Pending' || a.status === 'Upcoming');
  const completedApts = appointments.filter(a => a.status === 'Completed');
  const totalPatients = new Set(appointments.map(a => a.patientName)).size;

  const handleAction = (id, newStatus) => {
    updateAppointmentStatus(id, newStatus);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            Doctor Dashboard - {currentUser?.name || 'Dr. Anjali Menon'}
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Manage daily appointments, accept/reject booking requests, and update patient statuses.
          </p>
        </div>

        {/* Doctor Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2.5rem'
        }}>
          <StatCard title="Today's Appointments" value={todayApts.length} icon={Calendar} color="var(--primary)" bg="var(--primary-light)" />
          <StatCard title="Pending Requests" value={pendingApts.length} icon={AlertCircle} color="#b45309" bg="#fef3c7" />
          <StatCard title="Completed Consultations" value={completedApts.length} icon={CheckCircle2} color="var(--secondary)" bg="var(--secondary-light)" />
          <StatCard title="Total Unique Patients" value={totalPatients} icon={Users} color="var(--accent)" bg="#e0e7ff" />
        </div>

        {/* Appointment Table */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1.25rem' }}>
            Appointment Requests & Schedule
          </h2>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr key={apt.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{apt.patientName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{apt.patientPhone}</div>
                    </td>
                    <td>{apt.date}</td>
                    <td>{apt.time}</td>
                    <td style={{ maxWidth: '200px' }}>{apt.reason}</td>
                    <td>
                      <span className={`badge badge-${apt.status.toLowerCase()}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                          <>
                            <button
                              onClick={() => handleAction(apt.id, 'Completed')}
                              className="btn btn-secondary btn-sm"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => handleAction(apt.id, 'Upcoming')}
                              className="btn btn-primary btn-sm"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleAction(apt.id, 'Cancelled')}
                              className="btn btn-danger btn-sm"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {(apt.status === 'Completed' || apt.status === 'Cancelled') && (
                          <span style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>No Actions Required</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;
