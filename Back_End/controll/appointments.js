const Appointment = require('../Models/appointments');

// CREATE APPOINTMENT
const createAppointment = async (req, res) => {
  try {
    const { patientName, doctorName, departmentName, date, phone, message } = req.body;

    if (!patientName || !doctorName || !departmentName || !date || !phone) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled',
      });
    }

    const appointment = await Appointment.create({
      patientName,
      doctorName,
      departmentName,
      date,
      phone,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL APPOINTMENTS
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE APPOINTMENT
const getSingleAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE STATUS
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, prescription, date } = req.body;

    let updateFields = {};
    if (status !== undefined) updateFields.status = status;
    if (prescription !== undefined) updateFields.prescription = prescription;
    if (date !== undefined) updateFields.date = date;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment status updated',
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE APPOINTMENT
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAppointment,
  getAllAppointments,
  getSingleAppointment,
  updateAppointmentStatus,
  deleteAppointment,
};