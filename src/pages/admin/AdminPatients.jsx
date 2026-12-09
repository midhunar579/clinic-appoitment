import React from 'react';
import { LayoutDashboard, Stethoscope, Users, Calendar, Trash2, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

const AdminPatients = () => {
  const { patients } = useApp();

  const sidebarLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
    { label: 'Patients', path: '/admin/patients', icon: Users },
    { label: 'Appointments', path: '/admin/appointments', icon: Calendar }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            Registered Patients
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            View and manage patient accounts and medical records access.
          </p>
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Registration Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{p.name}</td>
                    <td>{p.email}</td>
                    <td>{p.phone}</td>
                    <td>{p.registrationDate}</td>
                    <td>
                      <span className="badge badge-active">{p.status}</span>
                    </td>
                    <td>
                      <button
                        onClick={() => alert(`Patient record details for ${p.name}`)}
                        className="btn btn-outline btn-sm"
                        style={{ gap: '0.3rem' }}
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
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

export default AdminPatients;
