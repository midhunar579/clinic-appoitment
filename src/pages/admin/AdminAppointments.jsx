import React from 'react';
import { LayoutDashboard, Stethoscope, Users, Calendar, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

const AdminAppointments = () => {
  const { appointments, updateAppointmentStatus } = useApp();

  const sidebarLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
    { label: 'Patients', path: '/admin/patients', icon: Users },
    { label: 'Appointments', path: '/admin/appointments', icon: Calendar }
  ];

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment as admin?')) {
      updateAppointmentStatus(id, 'Cancelled');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            System Appointments Directory
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Comprehensive list of all clinic bookings across patients and doctors.
          </p>
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(apt => (
                  <tr key={apt.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{apt.patientName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{apt.patientPhone}</div>
                    </td>
                    <td>{apt.doctorName}</td>
                    <td>{apt.date}</td>
                    <td>{apt.time}</td>
                    <td>
                      <span className={`badge badge-${apt.status.toLowerCase()}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      {apt.status !== 'Cancelled' && (
                        <button
                          onClick={() => handleCancel(apt.id)}
                          className="btn btn-outline btn-sm"
                          style={{ color: 'var(--danger)', borderColor: 'var(--danger-light)' }}
                        >
                          Cancel
                        </button>
                      )}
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

export default AdminAppointments;
