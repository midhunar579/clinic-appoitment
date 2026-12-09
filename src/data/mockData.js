// Initial Mock Data for Clinic System

export const INITIAL_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Anjali Menon',
    specialization: 'Cardiologist',
    experience: '12 Years',
    rating: 4.9,
    reviewsCount: 128,
    consultationFee: '$80',
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    timeSlots: ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
    available: true,
    email: 'anjali.menon@carepulse.com',
    phone: '+1 (555) 234-5678',
    qualification: 'MD, DM (Cardiology), FACC',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    about: 'Dr. Anjali Menon is a renowned Cardiologist with over 12 years of clinical excellence in diagnosing and treating complex cardiovascular disorders. She emphasizes preventive heart care and lifestyle medicine.'
  },
  {
    id: 'doc-2',
    name: 'Dr. Rahul Nair',
    specialization: 'General Physician',
    experience: '9 Years',
    rating: 4.8,
    reviewsCount: 95,
    consultationFee: '$50',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['09:00 AM', '09:30 AM', '10:30 AM', '11:00 AM', '04:00 PM'],
    available: true,
    email: 'rahul.nair@carepulse.com',
    phone: '+1 (555) 345-6789',
    qualification: 'MBBS, MD (Internal Medicine)',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    about: 'Dr. Rahul Nair specializes in internal medicine and family health. Known for empathetic care, detailed health screenings, and holistic wellness guidance.'
  },
  {
    id: 'doc-3',
    name: 'Dr. Meera Thomas',
    specialization: 'Dermatologist',
    experience: '8 Years',
    rating: 4.7,
    reviewsCount: 84,
    consultationFee: '$70',
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    timeSlots: ['10:00 AM', '11:00 AM', '02:30 PM', '04:30 PM'],
    available: true,
    email: 'meera.thomas@carepulse.com',
    phone: '+1 (555) 456-7890',
    qualification: 'MD (Dermatology, Venereology & Leprosy)',
    avatar: 'https://images.unsplash.com/photo-1594824813571-2153349a65e7?auto=format&fit=crop&q=80&w=400',
    about: 'Dr. Meera Thomas offers expert clinical and cosmetic dermatology procedures, treating skin allergies, acne, laser therapies, and anti-aging remedies.'
  },
  {
    id: 'doc-4',
    name: 'Dr. Arun Kumar',
    specialization: 'Orthopedic',
    experience: '15 Years',
    rating: 4.9,
    reviewsCount: 160,
    consultationFee: '$90',
    availableDays: ['Monday', 'Wednesday', 'Saturday'],
    timeSlots: ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'],
    available: false,
    email: 'arun.kumar@carepulse.com',
    phone: '+1 (555) 567-8901',
    qualification: 'MS (Orthopedics), M.Ch (Joint Replacement)',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    about: 'Dr. Arun Kumar is a senior Orthopedic Surgeon specializing in joint replacement, sports injury recovery, fracture care, and spinal health treatment.'
  },
  {
    id: 'doc-5',
    name: 'Dr. Sneha Joseph',
    specialization: 'Pediatrician',
    experience: '10 Years',
    rating: 4.9,
    reviewsCount: 142,
    consultationFee: '$60',
    availableDays: ['Monday', 'Tuesday', 'Friday', 'Saturday'],
    timeSlots: ['09:30 AM', '10:30 AM', '02:00 PM', '04:00 PM'],
    available: true,
    email: 'sneha.joseph@carepulse.com',
    phone: '+1 (555) 678-9012',
    qualification: 'MD (Pediatrics), DCH',
    avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=400',
    about: 'Dr. Sneha Joseph has dedicated 10+ years to child healthcare, growth monitoring, pediatric vaccinations, and childhood nutritional advisory.'
  }
];

export const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-101',
    patientName: 'John Doe',
    patientEmail: 'john.doe@example.com',
    patientPhone: '+1 (555) 987-6543',
    doctorId: 'doc-1',
    doctorName: 'Dr. Anjali Menon',
    specialization: 'Cardiologist',
    date: '2026-09-18',
    time: '10:00 AM',
    reason: 'Routine ECG and blood pressure review',
    status: 'Upcoming',
    createdAt: '2026-09-10'
  },
  {
    id: 'apt-102',
    patientName: 'Sarah Smith',
    patientEmail: 'sarah.smith@example.com',
    patientPhone: '+1 (555) 876-5432',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rahul Nair',
    specialization: 'General Physician',
    date: '2026-09-14',
    time: '09:30 AM',
    reason: 'Seasonal allergy consultation and prescription',
    status: 'Pending',
    createdAt: '2026-09-12'
  },
  {
    id: 'apt-103',
    patientName: 'John Doe',
    patientEmail: 'john.doe@example.com',
    patientPhone: '+1 (555) 987-6543',
    doctorId: 'doc-3',
    doctorName: 'Dr. Meera Thomas',
    specialization: 'Dermatologist',
    date: '2026-08-20',
    time: '02:30 PM',
    reason: 'Skin rash inspection',
    status: 'Completed',
    createdAt: '2026-08-15'
  },
  {
    id: 'apt-104',
    patientName: 'Michael Brown',
    patientEmail: 'michael.b@example.com',
    patientPhone: '+1 (555) 765-4321',
    doctorId: 'doc-5',
    doctorName: 'Dr. Sneha Joseph',
    specialization: 'Pediatrician',
    date: '2026-08-05',
    time: '11:00 AM',
    reason: 'Child vaccination tracking',
    status: 'Cancelled',
    createdAt: '2026-08-01'
  }
];

export const INITIAL_PATIENTS = [
  {
    id: 'pat-1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 987-6543',
    dob: '1990-05-15',
    gender: 'Male',
    address: '123 Main St, New York, NY 10001',
    registrationDate: '2026-01-10',
    status: 'Active'
  },
  {
    id: 'pat-2',
    name: 'Sarah Smith',
    email: 'sarah.smith@example.com',
    phone: '+1 (555) 876-5432',
    dob: '1994-08-22',
    gender: 'Female',
    address: '456 Oak Ave, Brooklyn, NY 11201',
    registrationDate: '2026-02-14',
    status: 'Active'
  },
  {
    id: 'pat-3',
    name: 'Michael Brown',
    email: 'michael.b@example.com',
    phone: '+1 (555) 765-4321',
    dob: '1985-11-30',
    gender: 'Male',
    address: '789 Pine Rd, Queens, NY 11101',
    registrationDate: '2026-03-01',
    status: 'Active'
  }
];
