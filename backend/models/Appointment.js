const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientName: {
    type: String
  },
  patientEmail: {
    type: String
  },
  patientPhone: {
    type: String
  },
  doctorName: {
    type: String
  },
  specialization: {
    type: String
  },
  date: {
    type: String,
    required: [true, 'Appointment date is required']
  },
  time: {
    type: String,
    required: [true, 'Appointment time slot is required']
  },
  reason: {
    type: String,
    required: [true, 'Reason for visit is required']
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Upcoming', 'Rejected', 'Cancelled', 'Completed'],
    default: 'Pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);
