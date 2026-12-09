import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ShieldCheck, Award, Clock, ArrowRight, UserCheck, Stethoscope, HeartPulse, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import DoctorCard from '../components/DoctorCard';
import AISymptomAssistant from '../components/AISymptomAssistant';

const Home = () => {
  const { doctors } = useApp();
  const popularDoctors = doctors.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 100%)',
        padding: '5rem 0 4rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'var(--white)',
              padding: '0.4rem 0.8rem',
              borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-sm)',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--primary)',
              marginBottom: '1.25rem'
            }}>
              <Sparkles size={16} />
              <span>Next-Gen Healthcare Management</span>
            </div>

            <h1 style={{
              fontSize: '3rem',
              fontWeight: 800,
              color: 'var(--gray-900)',
              lineHeight: 1.15,
              marginBottom: '1.25rem'
            }}>
              Your Health, <br />
              <span style={{ color: 'var(--primary)' }}>Our Priority</span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: 'var(--gray-600)',
              marginBottom: '2rem',
              maxWidth: '520px',
              lineHeight: 1.6
            }}>
              Book appointments with trusted doctors quickly and easily. Experience seamless healthcare management built for patients, doctors, and clinics.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/doctors" className="btn btn-primary btn-lg" style={{ gap: '0.5rem' }}>
                <span>Find a Doctor</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/doctors" className="btn btn-outline btn-lg">
                Book Appointment
              </Link>
            </div>

            <div style={{
              display: 'flex',
              gap: '2rem',
              marginTop: '3rem',
              borderTop: '1px solid rgba(0,0,0,0.08)',
              paddingTop: '1.5rem'
            }}>
              <div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)' }}>15+</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Expert Specialists</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)' }}>10k+</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Happy Patients</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-900)' }}>99%</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Satisfaction Rate</p>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
              alt="Healthcare Team"
              style={{
                width: '100%',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                border: '4px solid var(--white)'
              }}
            />
          </div>
        </div>
      </section>

      {/* AI Symptom Assistant Section */}
      <section style={{ backgroundColor: 'var(--gray-50)', padding: '1rem 0' }}>
        <div className="container">
          <AISymptomAssistant />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.75rem' }}>
              Why Choose CarePulse?
            </h2>
            <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem' }}>
              We simplify modern healthcare access with instant digital booking, qualified specialists, and complete data confidentiality.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem'
          }}>
            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{
                width: 60, height: 60, borderRadius: 'var(--radius)', backgroundColor: 'var(--primary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto'
              }}>
                <Calendar size={28} color="var(--primary)" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Easy Appointment Booking</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.925rem' }}>
                Select your preferred doctor, date, and time slot in less than 2 minutes without phone waiting queues.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{
                width: 60, height: 60, borderRadius: 'var(--radius)', backgroundColor: 'var(--secondary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto'
              }}>
                <Award size={28} color="var(--secondary)" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Qualified Doctors</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.925rem' }}>
                All medical practitioners in our network are board-certified with years of clinical expertise.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{
                width: 60, height: 60, borderRadius: 'var(--radius)', backgroundColor: '#fef3c7',
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto'
              }}>
                <ShieldCheck size={28} color="#b45309" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Secure Patient Information</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.925rem' }}>
                Your personal and medical records are encrypted and protected under strict healthcare privacy standards.
              </p>
            </div>

            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{
                width: 60, height: 60, borderRadius: 'var(--radius)', backgroundColor: '#e0e7ff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto'
              }}>
                <Clock size={28} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>24/7 Portal Support</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.925rem' }}>
                Manage appointments, view medical schedules, and contact help desk around the clock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Doctors Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Popular Specialists
              </h2>
              <p style={{ color: 'var(--gray-600)' }}>Top-rated physicians available for consultation this week.</p>
            </div>
            <Link to="/doctors" className="btn btn-outline" style={{ gap: '0.4rem' }}>
              <span>View All Doctors</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {popularDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner / CTA */}
      <section style={{
        backgroundColor: 'var(--primary)',
        color: 'var(--white)',
        padding: '4rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '700px' }}>
          <HeartPulse size={48} style={{ marginBottom: '1rem', opacity: 0.9 }} />
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '1rem' }}>
            Ready to Take Control of Your Health?
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            Join thousands of patients who trust CarePulse for quick, reliable, and compassionate medical care.
          </p>
          <Link to="/register" className="btn btn-secondary btn-lg">
            Create Your Account Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
