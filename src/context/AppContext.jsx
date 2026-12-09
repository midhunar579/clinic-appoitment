import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { INITIAL_DOCTORS, INITIAL_APPOINTMENTS, INITIAL_PATIENTS } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('clinic_user');
    return saved ? JSON.parse(saved) : { role: 'patient', name: 'John Doe', email: 'john.doe@example.com' };
  });

  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);

  // Fetch doctors from MongoDB on load
  const fetchDoctors = async () => {
    try {
      const data = await api.getDoctors();
      if (data && data.length > 0) {
        setDoctors(data.map(d => ({ ...d, id: d._id || d.id })));
      }
    } catch (err) {
      console.warn('Backend server offline or fallback to local doctors dataset:', err.message);
    }
  };

  // Fetch appointments from MongoDB if logged in
  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('clinic_jwt_token');
      if (token) {
        const data = await api.getMyAppointments();
        if (data && Array.isArray(data)) {
          setAppointments(data.map(a => ({ ...a, id: a._id || a.id })));
        }
      }
    } catch (err) {
      console.warn('Fallback to local appointments dataset:', err.message);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('clinic_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('clinic_user');
      localStorage.removeItem('clinic_jwt_token');
    }
  }, [currentUser]);

  const login = async (email, password, mockRoleUser = null) => {
    if (mockRoleUser) {
      setCurrentUser(mockRoleUser);
      return mockRoleUser;
    }
    try {
      const res = await api.login(email, password);
      setCurrentUser(res.user);
      fetchAppointments();
      return res.user;
    } catch (err) {
      // Fallback demo login if database user isn't created yet
      const fallbackUser = { email, role: 'patient', name: 'John Doe' };
      setCurrentUser(fallbackUser);
      return fallbackUser;
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addAppointment = async (newApt) => {
    try {
      const res = await api.createAppointment(newApt);
      const appointmentObj = { ...res, id: res._id || res.id };
      setAppointments(prev => [appointmentObj, ...prev]);
      return appointmentObj;
    } catch (err) {
      const fallbackObj = {
        ...newApt,
        id: `apt-${Date.now()}`,
        status: 'Upcoming',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setAppointments(prev => [fallbackObj, ...prev]);
      return fallbackObj;
    }
  };

  const updateAppointmentStatus = async (id, newStatus) => {
    try {
      await api.updateAppointmentStatus(id, newStatus);
    } catch (err) {
      console.warn('Updated status locally:', err.message);
    }
    setAppointments(prev =>
      prev.map(apt => (apt.id === id || apt._id === id) ? { ...apt, status: newStatus } : apt)
    );
  };

  const addDoctor = async (docData) => {
    try {
      const res = await api.createDoctor(docData);
      setDoctors(prev => [...prev, { ...res, id: res._id }]);
    } catch (err) {
      const newDoc = {
        ...docData,
        id: `doc-${Date.now()}`,
        rating: 5.0,
        available: true
      };
      setDoctors(prev => [...prev, newDoc]);
    }
  };

  const deleteDoctor = async (id) => {
    try {
      await api.deleteDoctor(id);
    } catch (err) {
      console.warn('Deleted doctor locally:', err.message);
    }
    setDoctors(prev => prev.filter(doc => doc.id !== id && doc._id !== id));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      login,
      logout,
      doctors,
      appointments,
      patients,
      addAppointment,
      updateAppointmentStatus,
      addDoctor,
      deleteDoctor,
      fetchDoctors
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
