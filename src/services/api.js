// Centralized API Client Service for CarePulse Clinic Backend

const API_BASE_URL = 'http://localhost:5000/api';

// Helper to get stored auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('clinic_jwt_token');
  return token ? {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  } : {
    'Content-Type': 'application/json'
  };
};

export const api = {
  // Auth APIs
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    if (data.token) {
      localStorage.setItem('clinic_jwt_token', data.token);
    }
    return data;
  },

  register: async (userData) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    if (data.token) {
      localStorage.setItem('clinic_jwt_token', data.token);
    }
    return data;
  },

  // Doctor APIs
  getDoctors: async (specialization = '') => {
    const url = specialization && specialization !== 'All'
      ? `${API_BASE_URL}/doctors/specialization/${encodeURIComponent(specialization)}`
      : `${API_BASE_URL}/doctors`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch doctors');
    return data;
  },

  getDoctorById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/doctors/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Doctor not found');
    return data;
  },

  createDoctor: async (doctorData) => {
    const res = await fetch(`${API_BASE_URL}/doctors`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(doctorData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to add doctor');
    return data;
  },

  deleteDoctor: async (id) => {
    const res = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete doctor');
    return data;
  },

  // Appointment APIs
  createAppointment: async (appointmentData) => {
    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(appointmentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Booking failed');
    return data;
  },

  getMyAppointments: async () => {
    const res = await fetch(`${API_BASE_URL}/appointments/my`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch appointments');
    return data;
  },

  updateAppointmentStatus: async (id, status) => {
    const res = await fetch(`${API_BASE_URL}/appointments/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update status');
    return data;
  },

  // AI Symptom API
  checkSymptoms: async (symptoms) => {
    const res = await fetch(`${API_BASE_URL}/ai/symptom-check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'AI Symptom check failed');
    return data;
  }
};
