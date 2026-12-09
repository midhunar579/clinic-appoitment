import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'var(--primary)', bg = 'var(--primary-light)', subtitle }) => {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: 'var(--radius)',
        backgroundColor: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        {Icon && <Icon size={26} color={color} />}
      </div>
      <div>
        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-500)' }}>{title}</p>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gray-900)', lineHeight: 1.2 }}>{value}</h3>
        {subtitle && <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '0.2rem' }}>{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatCard;
