import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, Save } from 'lucide-react';
import Sidebar from '../../components/Sidebar';

const DoctorAvailability = () => {
  const [selectedDays, setSelectedDays] = useState(['Monday', 'Wednesday', 'Friday']);
  const [morningSlot, setMorningSlot] = useState(true);
  const [afternoonSlot, setAfternoonSlot] = useState(true);
  const [savedMessage, setSavedMessage] = useState('');

  const sidebarLinks = [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: Calendar, exact: true },
    { label: 'Appointments', path: '/doctor/appointments', icon: Clock },
    { label: 'Availability', path: '/doctor/availability', icon: Calendar },
    { label: 'Doctor Profile', path: '/doctor/dashboard', icon: Users }
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const toggleDay = (day) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage('Availability schedule saved successfully!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar links={sidebarLinks} />

      <main className="dashboard-main">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)' }}>
            Manage Doctor Availability
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem' }}>
            Set your weekly working days and consultation time blocks.
          </p>
        </div>

        {savedMessage && (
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
            <span>{savedMessage}</span>
          </div>
        )}

        <div className="card" style={{ maxWidth: '650px', padding: '2.5rem' }}>
          <form onSubmit={handleSave}>
            {/* Days selection */}
            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label className="form-label" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} color="var(--primary)" />
                <span>Working Days</span>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.75rem' }}>
                {daysOfWeek.map((day) => {
                  const isSelected = selectedDays.includes(day);
                  return (
                    <button
                      type="button"
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`btn ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.875rem', padding: '0.625rem' }}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Windows */}
            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label className="form-label" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} color="var(--secondary)" />
                <span>Consultation Time Blocks</span>
              </label>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  backgroundColor: 'var(--gray-50)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  border: '1px solid var(--gray-200)'
                }}>
                  <input
                    type="checkbox"
                    checked={morningSlot}
                    onChange={(e) => setMorningSlot(e.target.checked)}
                  />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--gray-900)' }}>Morning Shift</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>09:00 AM - 01:00 PM</span>
                  </div>
                </label>

                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  backgroundColor: 'var(--gray-50)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  border: '1px solid var(--gray-200)'
                }}>
                  <input
                    type="checkbox"
                    checked={afternoonSlot}
                    onChange={(e) => setAfternoonSlot(e.target.checked)}
                  />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--gray-900)' }}>Afternoon Shift</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>02:00 PM - 05:00 PM</span>
                  </div>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', gap: '0.5rem' }}>
              <Save size={18} />
              <span>Save Availability</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default DoctorAvailability;
