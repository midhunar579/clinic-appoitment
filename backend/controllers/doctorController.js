const Doctor = require('../models/Doctor');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors' });
  }
};

// @desc    Get single doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctor details' });
  }
};

// @desc    Get doctors by specialization
// @route   GET /api/doctors/specialization/:specialization
// @access  Public
const getDoctorsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;
    const doctors = await Doctor.find({
      specialization: { $regex: new RegExp(specialization, 'i') }
    });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors by specialization' });
  }
};

// @desc    Create new doctor
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      specialization,
      qualification,
      experience,
      consultationFee,
      availableDays,
      availableTimeSlots,
      image,
      about
    } = req.body;

    const doctorExists = await Doctor.findOne({ email });
    if (doctorExists) {
      return res.status(400).json({ message: 'Doctor with this email already exists' });
    }

    const doctor = await Doctor.create({
      name,
      email,
      specialization,
      qualification: qualification || 'MD / MBBS',
      experience,
      consultationFee,
      availableDays: availableDays || ['Monday', 'Wednesday', 'Friday'],
      availableTimeSlots: availableTimeSlots || ['09:00 AM', '11:00 AM', '02:00 PM'],
      image: image || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      about: about || 'Experienced healthcare specialist'
    });

    res.status(201).json(doctor);
  } catch (error) {
    console.error('Create Doctor Error:', error);
    res.status(500).json({ message: 'Error creating doctor profile' });
  }
};

// @desc    Update doctor
// @route   PUT /api/doctors/:id
// @access  Private/Admin
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedDoctor);
  } catch (error) {
    res.status(500).json({ message: 'Error updating doctor profile' });
  }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Doctor removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting doctor' });
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  getDoctorsBySpecialization,
  createDoctor,
  updateDoctor,
  deleteDoctor
};
