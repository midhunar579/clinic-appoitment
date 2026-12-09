import React, { useState } from 'react';
import { Calendar, Clock, User, CheckCircle2, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

const PatientProfile = () => {
  const { currentUser, login } = useApp();

  const [name, setName] = useState(currentUser?.name || 'John Doe');
  const [email, setEmail] = useState(currentUser?.email || 'john.doe@example.com');
  const [phone, setPhone] = useState('+1 (555) 987-6543');
  const [dob, setDob] = useState('1990-05-15');
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('123 Main St, New York, NY 10001');
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');

  const sidebarLinks = [
    { label: 'Dashboard', path: '/patient/dashboard', icon: Calendar, exact: true },
    { label: 'My Appointments', path: '/patient/appointments', icon: Clock },
    { label: 'Find Doctors', path: '/doctors', icon: User },
    { label: 'My Profile', path: '/patient/profile', icon: User }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    login({ ...currentUser, name, email });
    setIsEditing(false);
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            Patient Profile
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Manage your personal healthcare details and contact preferences.
          </p>
        </div>

        {message && (
          <div style={{
            backgroundColor: 'var(--success-light)',
            color: '#047857',
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <CheckCircle2 size={20} />
            <span>{message}</span>
          </div>
        )}

        <div className="card" style={{ maxWidth: '700px', padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%', backgroundColor: 'var(--primary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)'
              }}>
                {name.charAt(0)}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)' }}>{name}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>Patient Account</p>
              </div>
            </div>

            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="btn btn-outline btn-sm">
                Edit Profile
              </button>
            ) : (
              <button onClick={() => setIsEditing(false)} className="btn btn-outline btn-sm">
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  disabled={!isEditing}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  disabled={!isEditing}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  disabled={!isEditing}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  className="form-control"
                  value={dob}
                  disabled={!isEditing}
                  onChange={(e) => setDob(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gender</label>
                <select
                  className="form-control"
                  value={gender}
                  disabled={!isEditing}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Residential Address</label>
              <textarea
                className="form-control"
                style={{ minHeight: '80px' }}
                value={address}
                disabled={!isEditing}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            {isEditing && (
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary" style={{ gap: '0.5rem' }}>
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  );
};

export default PatientProfile;
