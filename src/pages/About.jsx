import React from 'react';
import { Award, Users, HeartPulse, ShieldCheck, CheckCircle2 } from 'lucide-react';
import StatCard from '../components/StatCard';

const About = () => {
  return (
    <div style={{ padding: '4rem 0 5rem 0', backgroundColor: 'var(--gray-50)', minHeight: '85vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
            About CarePulse Clinic
          </h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Dedicated to providing accessible, high-quality, and patient-centered healthcare services powered by modern digital innovation.
          </p>
        </div>

        {/* Story Section */}
        <div className="card" style={{ padding: '3rem', marginBottom: '3rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1rem' }}>
                Transforming the Clinic Experience
              </h2>
              <p style={{ color: 'var(--gray-700)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Founded with a vision to eliminate long waiting queues and tedious paperwork, CarePulse bridges patients directly with qualified specialists. Our integrated platform enables instant online appointment booking, digital health record management, and transparent doctor schedules.
              </p>
              <p style={{ color: 'var(--gray-700)', lineHeight: 1.7 }}>
                Whether you require routine diagnostic checkups, specialist cardiology advisory, or pediatric care, our state-of-the-art facility is equipped to deliver compassionate medical treatment.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Clinic Interior"
                style={{ width: '100%', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-md)' }}
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
          <div className="card" style={{ padding: '2rem', borderTop: '4px solid var(--primary)' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
              Our Mission
            </h3>
            <p style={{ color: 'var(--gray-600)', lineHeight: 1.6 }}>
              To deliver prompt, compassionate, and evidence-based medical care while leveraging technology to simplify healthcare management for every family.
            </p>
          </div>

          <div className="card" style={{ padding: '2rem', borderTop: '4px solid var(--secondary)' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
              Our Vision
            </h3>
            <p style={{ color: 'var(--gray-600)', lineHeight: 1.6 }}>
              To become the region’s premier healthcare ecosystem trusted for medical excellence, seamless appointment scheduling, and patient satisfaction.
            </p>
          </div>
        </div>

        {/* Healthcare Statistics */}
        <div style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '1.5rem', textAlign: 'center' }}>
            CarePulse Impact & Statistics
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            <StatCard title="Total Patients Served" value="12,400+" icon={Users} color="var(--primary)" bg="var(--primary-light)" />
            <StatCard title="Certified Doctors" value="25+" icon={Award} color="var(--secondary)" bg="var(--secondary-light)" />
            <StatCard title="Appointments Booked" value="45,000+" icon={HeartPulse} color="#b45309" bg="#fef3c7" />
            <StatCard title="Satisfaction Score" value="99.4%" icon={ShieldCheck} color="var(--accent)" bg="#e0e7ff" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
