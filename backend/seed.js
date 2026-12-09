const Doctor = require('./models/Doctor');

const sampleDoctors = [
  {
    name: 'Dr. Anjali Menon',
    email: 'anjali.menon@carepulse.com',
    specialization: 'Cardiologist',
    qualification: 'MD, DM (Cardiology)',
    experience: '12 Years',
    consultationFee: '$80',
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    availableTimeSlots: ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    about: 'Renowned Cardiologist with 12+ years clinical experience in cardiovascular health and preventative care.'
  },
  {
    name: 'Dr. Rahul Nair',
    email: 'rahul.nair@carepulse.com',
    specialization: 'General Physician',
    qualification: 'MBBS, MD (Internal Medicine)',
    experience: '9 Years',
    consultationFee: '$50',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    availableTimeSlots: ['09:00 AM', '09:30 AM', '10:30 AM', '11:00 AM'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    about: 'Specializes in family medicine, wellness consultations, and general body diagnostics.'
  },
  {
    name: 'Dr. Meera Thomas',
    email: 'meera.thomas@carepulse.com',
    specialization: 'Dermatologist',
    qualification: 'MD (Dermatology)',
    experience: '8 Years',
    consultationFee: '$70',
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    availableTimeSlots: ['10:00 AM', '11:00 AM', '02:30 PM'],
    image: 'https://images.unsplash.com/photo-1594824813571-2153349a65e7?auto=format&fit=crop&q=80&w=400',
    about: 'Offers clinical dermatology, skin therapy, allergy treatments, and cosmetic advisory.'
  },
  {
    name: 'Dr. Arun Kumar',
    email: 'arun.kumar@carepulse.com',
    specialization: 'Orthopedic Doctor',
    qualification: 'MS (Orthopedics)',
    experience: '15 Years',
    consultationFee: '$90',
    availableDays: ['Monday', 'Wednesday', 'Saturday'],
    availableTimeSlots: ['09:00 AM', '11:00 AM', '01:00 PM'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    about: 'Senior Orthopedic Surgeon specializing in joint replacement, spinal care, and sports injuries.'
  },
  {
    name: 'Dr. Sneha Joseph',
    email: 'sneha.joseph@carepulse.com',
    specialization: 'Pediatrician',
    qualification: 'MD (Pediatrics)',
    experience: '10 Years',
    consultationFee: '$60',
    availableDays: ['Monday', 'Tuesday', 'Friday'],
    availableTimeSlots: ['09:30 AM', '10:30 AM', '02:00 PM'],
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=400',
    about: 'Dedicated child healthcare specialist focusing on pediatric growth, immunity, and vaccinations.'
  },
  {
    name: 'Dr. Neha Mathew',
    email: 'neha.mathew@carepulse.com',
    specialization: 'Ophthalmologist',
    qualification: 'MS (Ophthalmology)',
    experience: '7 Years',
    consultationFee: '$75',
    availableDays: ['Wednesday', 'Thursday', 'Friday'],
    availableTimeSlots: ['10:00 AM', '11:30 AM', '03:00 PM'],
    image: 'https://images.unsplash.com/photo-1594824813571-2153349a65e7?auto=format&fit=crop&q=80&w=400',
    about: 'Expert eye specialist handling refractive vision care, cataract evaluation, and eye wellness.'
  }
];

const seedDoctors = async () => {
  try {
    const count = await Doctor.countDocuments();
    if (count === 0) {
      await Doctor.insertMany(sampleDoctors);
      console.log('Sample doctors seeded successfully into MongoDB.');
    }
  } catch (error) {
    console.error('Error seeding doctors:', error);
  }
};

module.exports = seedDoctors;
