import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Sparkles, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { analyzeSymptomsText } from '../data/symptoms';
import { api } from '../services/api';

const AISymptomAssistant = () => {
  const [symptomsInput, setSymptomsInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!symptomsInput.trim()) return;

    setResult(null);
    setIsAnalyzing(true);

    try {
      const data = await api.checkSymptoms(symptomsInput);
      setResult({
        specialization: data.recommendedSpecialist,
        reason: data.reason
      });
    } catch (err) {
      const fallback = analyzeSymptomsText(symptomsInput);
      setResult(fallback);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleViewDoctors = () => {
    if (result?.specialization) {
      navigate(`/doctors?specialization=${encodeURIComponent(result.specialization)}`);
    } else {
      navigate('/doctors');
    }
  };

  return (
    <div className="card" style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
      border: '1.5px solid var(--primary-light)',
      padding: '2.25rem',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      margin: '2rem 0'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '0.75rem' }}>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius)',
          backgroundColor: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary)'
        }}>
          <Bot size={26} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gray-900)' }}>
              AI Symptom Assistant
            </h3>
            <span style={{
              backgroundColor: 'var(--primary)',
              color: '#ffffff',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.15rem 0.5rem',
              borderRadius: 'var(--radius-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem'
            }}>
              <Sparkles size={11} /> Smart AI
            </span>
          </div>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.925rem', marginTop: '0.15rem' }}>
            Describe your symptoms and find the right specialist for your appointment.
          </p>
        </div>
      </div>

      <form onSubmit={handleAnalyze} style={{ marginTop: '1.5rem' }}>
        <div className="form-group" style={{ marginBottom: '1.25rem' }}>
          <label className="form-label">What symptoms are you experiencing?</label>
          <textarea
            className="form-control"
            style={{
              minHeight: '100px',
              padding: '0.875rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.95rem',
              border: '1px solid var(--gray-300)',
              lineHeight: '1.5'
            }}
            placeholder="Example: I have skin itching, rashes and redness..."
            value={symptomsInput}
            onChange={(e) => setSymptomsInput(e.target.value)}
            disabled={isAnalyzing}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isAnalyzing || !symptomsInput.trim()}
            style={{ padding: '0.75rem 1.5rem', gap: '0.5rem' }}
          >
            {isAnalyzing ? (
              <>
                <div style={{
                  width: 16, height: 16, border: '2px solid #fff', borderTopColor: 'transparent',
                  borderRadius: '50%', animation: 'spin 0.8s linear infinite'
                }} />
                <span>Analyzing your symptoms...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Analyze Symptoms</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Result Card */}
      {result && (
        <div style={{
          marginTop: '1.75rem',
          padding: '1.5rem',
          backgroundColor: 'var(--white)',
          borderRadius: 'var(--radius)',
          borderLeft: '5px solid var(--primary)',
          boxShadow: 'var(--shadow-sm)',
          animation: 'fadeIn 0.3s ease-in'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            <CheckCircle2 size={18} />
            <span>AI Recommendation Result</span>
          </div>

          <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Recommended Specialist:</span>
              <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--gray-900)', marginTop: '0.1rem' }}>
                {result.specialization}
              </h4>
              <p style={{ color: 'var(--gray-700)', fontSize: '0.925rem', marginTop: '0.4rem', maxWidth: '540px' }}>
                {result.reason}
              </p>
            </div>

            <button
              onClick={handleViewDoctors}
              className="btn btn-secondary"
              style={{ gap: '0.5rem', whiteSpace: 'nowrap' }}
            >
              <span>View Available Doctors</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        marginTop: '1.5rem',
        color: 'var(--gray-500)',
        fontSize: '0.8rem'
      }}>
        <AlertTriangle size={14} style={{ flexShrink: 0, color: 'var(--warning)' }} />
        <span>This AI assistant provides general guidance only and is not a medical diagnosis. In case of emergency, please visit a clinic or call local emergency services immediately.</span>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default AISymptomAssistant;
