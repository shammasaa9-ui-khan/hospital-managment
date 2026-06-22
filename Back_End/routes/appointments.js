const express = require('express');
const router = express.Router();

const {
  createAppointment,
  getAllAppointments,
  getSingleAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} = require('../controll/appointments');
const { protect, authorize } = require('../middleware/auth-middleware');

router.post('/create', protect, createAppointment);
router.get('/all', protect, authorize('admin', 'doctor', 'user'), getAllAppointments);
router.get('/:id', protect, getSingleAppointment);
router.put('/update/:id', protect, authorize('admin', 'doctor', 'user'), updateAppointmentStatus);
router.delete('/delete/:id', protect, authorize('admin', 'doctor', 'user'), deleteAppointment);

module.exports = router;