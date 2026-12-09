import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Filter, Stethoscope } from 'lucide-react';
import { useApp } from '../context/AppContext';
import DoctorCard from '../components/DoctorCard';

const Doctors = () => {
  const { doctors } = useApp();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState('');
  const [specialization, setSpecialization] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const specParam = params.get('specialization');
    if (specParam) {
      setSpecialization(specParam);
    }
  }, [location.search]);

  // Extract list of specializations
  const specializations = ['All', ...new Set(doctors.map(d => d.specialization))];

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpec = specialization === 'All' || doc.specialization === specialization;
    const matchesAvail = availabilityFilter === 'All' ||
                         (availabilityFilter === 'Available' && doc.available) ||
                         (availabilityFilter === 'Unavailable' && !doc.available);

    return matchesSearch && matchesSpec && matchesAvail;
  });

  return (
    <div style={{ padding: '3rem 0 5rem 0', backgroundColor: 'var(--gray-50)', minHeight: '85vh' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem', textAlign: 'center', maxWidth: '650px', margin: '0 auto 2.5rem auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'var(--primary-light)',
            padding: '0.35rem 0.8rem', borderRadius: 'var(--radius-full)', color: 'var(--primary)',
            fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem'
          }}>
            <Stethoscope size={16} />
            <span>Top Medical Practitioners</span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
            Find & Book Trusted Doctors
          </h1>
          <p style={{ color: 'var(--gray-600)' }}>
            Search by doctor name or specialty, filter by availability, and confirm your slot instantly.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="card" style={{ padding: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {/* Search Input */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Search Doctor / Specialty</label>
              <div style={{ position: 'relative' }}>
                <Search size={18} color="var(--gray-400)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '40px' }}
                  placeholder="e.g. Dr. Anjali or Cardiology"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Specialization Filter */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Filter by Specialization</label>
              <select
                className="form-control"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              >
                {specializations.map((spec, i) => (
                  <option key={i} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Filter by Availability</label>
              <select
                className="form-control"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available Today</option>
                <option value="Unavailable">Currently Busy</option>
              </select>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--gray-500)' }}>
            <Filter size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '0.5rem' }}>
              No Doctors Found
            </h3>
            <p>Try resetting your search query or filter options to see more medical practitioners.</p>
            <button
              onClick={() => { setSearchTerm(''); setSpecialization('All'); setAvailabilityFilter('All'); }}
              className="btn btn-outline"
              style={{ marginTop: '1.5rem' }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
