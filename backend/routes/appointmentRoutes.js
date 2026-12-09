const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  updateAppointmentStatus
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, createAppointment);
router.get('/my', protect, getMyAppointments);
router.get('/doctor', protect, authorize('doctor', 'admin'), getDoctorAppointments);
router.get('/', protect, authorize('admin'), getAllAppointments);
router.put('/:id/status', protect, updateAppointmentStatus);

module.exports = router;
