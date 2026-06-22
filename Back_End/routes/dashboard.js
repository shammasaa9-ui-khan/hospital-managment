const express = require('express');
const router = express.Router();

const Doctor = require('../Models/doctoe_model');
const Patient = require('../Models/pacient');
const Appointment = require('../Models/appointments');
const Department = require('../Models/department_model')
const { protect, authorize } = require('../middleware/auth-middleware');

router.get('/', protect, authorize('admin', 'doctor'), async (req, res) => {
  try {
    const doctors = await Doctor.countDocuments();
    const patients = await Patient.countDocuments();
    const departments = await Department.countDocuments();
    const appointments = await Appointment.countDocuments();

    const recentAppointments = await Appointment
      .find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalDoctors: doctors,
      totalPatients: patients,
      totalDepartments: departments,
      totalAppointments: appointments,
      recentAppointments: recentAppointments
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;