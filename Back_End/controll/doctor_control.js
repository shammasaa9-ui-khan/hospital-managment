// Controller for Hospital operations - Updated for filtering fix
const Hospital = require('../Models/doctoe_model');
const User = require('../Models/user_model');
const bcrypt = require('bcryptjs');


const getallhospital = async (req, res) => {
  try {
    const { department, specialization } = req.query;
    let filter = {};

    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }

    if (specialization) {
      filter.specialization = { $regex: specialization, $options: 'i' };
    }

    const doctors = await Hospital.find(filter);

    return res.status(200).json({
      success: true,
      message: doctors.length
        ? "Doctors fetched successfully"
        : "No doctors found",
      count: doctors.length,
      data: doctors
    });

  } catch (error) {
    console.error("Error in getAllDoctors:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

const getallhospitalByid = async (req, res) => {
  try {
    const hospitalById = req.params.id;

    const details = await Hospital.findById(hospitalById);

    if (!details) {
      return res.status(404).json({
        success: false,
        message: 'This hospital id is not found'
      });
    }

    res.status(202).json({
      success: true,
      message: 'Hospital found successfully',
      data: details
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}

const addDelatils = async (req, res) => {
  try {
    const { name, email, department, experience, qualification, password, image } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email already exists'
      });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User record first
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'doctor'
    });

    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: 'Failed to create user account for Doctor'
      });
    }

    // Create Doctor record
    const newdetails = await Hospital.create({
      name,
      email,
      department,
      experience,
      qualification,
      image,
      status: 'Available'
    });

    res.status(201).json({
      success: true,
      message: 'Doctor and User account created successfully',
      data: newdetails
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

const UpdatedHosId = async (req, res) => {
  try {

    const updatedata = req.body;
    const hospitalId = req.params.id;

    const updateHos = await Hospital.findByIdAndUpdate(
      hospitalId,
      updatedata,
      {
        new: true,
        // runValidators: true
      }
    );

    if (!updateHos) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found"
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hospital updated successfully',
      data: updateHos
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};

const deletedId = async (req, res) => {
  try {
    const hosID = req.params.id; // ✅ FIXED

    const deletehos = await Hospital.findByIdAndDelete(hosID);

    if (!deletehos) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Deleted successfully',
      data: deletehos, // optional
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};





module.exports = { getallhospitalByid, getallhospital, addDelatils, UpdatedHosId, deletedId };

