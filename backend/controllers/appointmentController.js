const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private/Patient
const createAppointment = async (req, res) => {
  try {
    const { doctor, date, time, reason } = req.body;

    if (!doctor || !date || !time || !reason) {
      return res.status(400).json({ message: 'Please provide doctor, date, time, and reason' });
    }

    // Check doctor exists
    const doctorObj = await Doctor.findById(doctor);
    if (!doctorObj) {
      return res.status(404).json({ message: 'Selected doctor not found' });
    }

    // Check for existing appointment for doctor at same date and time
    const existingAppointment = await Appointment.findOne({
      doctor,
      date,
      time,
      status: { $nin: ['Cancelled', 'Rejected'] }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      patientName: req.user.name,
      patientEmail: req.user.email,
      patientPhone: req.user.phone || '+1 (555) 000-0000',
      doctor,
      doctorName: doctorObj.name,
      specialization: doctorObj.specialization,
      date,
      time,
      reason,
      status: 'Pending'
    });

    res.status(201).json(appointment);
  } catch (error) {
    console.error('Create Appointment Error:', error);
    res.status(500).json({ message: 'Server error creating appointment' });
  }
};

// @desc    Get logged in patient appointments
// @route   GET /api/appointments/my
// @access  Private/Patient
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'name specialization image qualification consultationFee')
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching patient appointments' });
  }
};

// @desc    Get logged in doctor appointments
// @route   GET /api/appointments/doctor
// @access  Private/Doctor
const getDoctorAppointments = async (req, res) => {
  try {
    // Match by doctor name/email or patient records for doctor
    const doctorObj = await Doctor.findOne({ email: req.user.email });
    let filter = {};
    if (doctorObj) {
      filter = { doctor: doctorObj._id };
    }

    const appointments = await Appointment.find(filter)
      .populate('patient', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctor appointments' });
  }
};

// @desc    Get all appointments (Admin)
// @route   GET /api/appointments
// @access  Private/Admin
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({})
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching all appointments' });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Patient can cancel their own appointment
    if (req.user.role === 'patient') {
      if (appointment.patient.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized to update this appointment' });
      }
      if (status !== 'Cancelled') {
        return res.status(400).json({ message: 'Patients can only cancel appointments' });
      }
    }

    // Doctor/Admin update statuses
    appointment.status = status;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Error updating appointment status' });
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  updateAppointmentStatus
};
