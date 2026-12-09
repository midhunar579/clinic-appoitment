const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Doctor name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true
  },
  specialization: {
    type: String,
    required: [true, 'Specialization is required'],
    enum: [
      'General Physician',
      'Cardiologist',
      'Dermatologist',
      'Orthopedic Doctor',
      'Orthopedic',
      'Pediatrician',
      'Ophthalmologist'
    ]
  },
  qualification: {
    type: String,
    default: 'MD / MBBS'
  },
  experience: {
    type: String,
    required: [true, 'Experience is required']
  },
  consultationFee: {
    type: String,
    required: [true, 'Consultation fee is required']
  },
  availableDays: {
    type: [String],
    default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  },
  availableTimeSlots: {
    type: [String],
    default: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
  },
  about: {
    type: String,
    default: 'Experienced healthcare practitioner committed to comprehensive patient care.'
  },
  rating: {
    type: Number,
    default: 4.8
  },
  available: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Doctor', doctorSchema);
