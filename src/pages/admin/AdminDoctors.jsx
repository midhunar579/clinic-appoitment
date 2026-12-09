import React, { useState } from 'react';
import { LayoutDashboard, Stethoscope, Users, Calendar, Plus, Trash2, Edit } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

const AdminDoctors = () => {
  const { doctors, deleteDoctor, addDoctor } = useApp();
  const [showModal, setShowModal] = useState(false);

  // Form states for new doctor
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('Cardiologist');
  const [experience, setExperience] = useState('5 Years');
  const [email, setEmail] = useState('');
  const [consultationFee, setConsultationFee] = useState('$70');

  const sidebarLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, exact: true },
    { label: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
    { label: 'Patients', path: '/admin/patients', icon: Users },
    { label: 'Appointments', path: '/admin/appointments', icon: Calendar }
  ];

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    addDoctor({
      name,
      specialization,
      experience,
      email,
      consultationFee,
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      timeSlots: ['09:00 AM', '11:00 AM', '02:00 PM'],
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      about: `${name} is an experienced specialist dedicated to high quality medical care.`
    });

    setShowModal(false);
    setName('');
    setEmail('');
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name} from the system?`)) {
      deleteDoctor(id);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
              Manage Doctors
            </h1>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
              Add, update, or remove medical specialists from the clinic directory.
            </p>
          </div>

          <button onClick={() => setShowModal(true)} className="btn btn-primary" style={{ gap: '0.4rem' }}>
            <Plus size={18} />
            <span>Add Doctor</span>
          </button>
        </div>

        {/* Doctors Table */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(doc => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img src={doc.avatar} alt={doc.name} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                        <span style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{doc.name}</span>
                      </div>
                    </td>
                    <td>{doc.specialization}</td>
                    <td>{doc.experience}</td>
                    <td>{doc.email}</td>
                    <td>
                      <span className={`badge ${doc.available ? 'badge-available' : 'badge-cancelled'}`}>
                        {doc.available ? 'Active' : 'Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => alert(`Editing doctor ${doc.name}`)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '0.25rem 0.5rem' }}
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id, doc.name)}
                          className="btn btn-danger btn-sm"
                          style={{ padding: '0.25rem 0.5rem' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Doctor Modal Overlay */}
        {showModal && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
          }}>
            <div className="card" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.25rem' }}>Add New Doctor</h2>
              <form onSubmit={handleAddDoctor}>
                <div className="form-group">
                  <label className="form-label">Doctor Name</label>
                  <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Dr. Jane Smith" />
                </div>
                <div className="form-group">
                  <label className="form-label">Specialization</label>
                  <input type="text" className="form-control" value={specialization} onChange={(e) => setSpecialization(e.target.value)} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Experience</label>
                    <input type="text" className="form-control" value={experience} onChange={(e) => setExperience(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Consultation Fee</label>
                    <input type="text" className="form-control" value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="doctor@carepulse.com" />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" className="btn btn-primary">Add Doctor</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDoctors;
