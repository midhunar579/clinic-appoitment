import React from 'react';
import { LayoutDashboard, Stethoscope, Users, Calendar, BarChart2, Settings } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import StatCard from '../../components/StatCard';

const AdminDashboard = () => {
  const { doctors, appointments, patients } = useApp();

  const sidebarLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
    { label: 'Patients', path: '/admin/patients', icon: Users },
    { label: 'Appointments', path: '/admin/appointments', icon: Calendar }
  ];

  const pendingCount = appointments.filter(a => a.status === 'Pending' || a.status === 'Upcoming').length;

  const chartData = [
    { name: 'Mon', appointments: 12 },
    { name: 'Tue', appointments: 19 },
    { name: 'Wed', appointments: 15 },
    { name: 'Thu', appointments: 22 },
    { name: 'Fri', appointments: 25 },
    { name: 'Sat', appointments: 10 },
    { name: 'Sun', appointments: 5 }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            System Admin Console
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Overview of clinic activity, medical personnel, and appointment throughput.
          </p>
        </div>

        {/* Statistics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2.5rem'
        }}>
          <StatCard title="Total Doctors" value={doctors.length} icon={Stethoscope} color="var(--primary)" bg="var(--primary-light)" />
          <StatCard title="Total Registered Patients" value={patients.length} icon={Users} color="var(--secondary)" bg="var(--secondary-light)" />
          <StatCard title="Total Appointments" value={appointments.length} icon={Calendar} color="var(--accent)" bg="#e0e7ff" />
          <StatCard title="Pending Approvals" value={pendingCount} icon={BarChart2} color="#b45309" bg="#fef3c7" />
        </div>

        {/* Chart Card */}
        <div className="card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1.5rem' }}>
            Weekly Appointment Trends
          </h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--gray-200)" />
                <XAxis dataKey="name" stroke="var(--gray-500)" />
                <YAxis stroke="var(--gray-500)" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--white)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--gray-200)' }}
                />
                <Bar dataKey="appointments" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
