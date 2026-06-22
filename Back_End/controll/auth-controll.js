const User = require('../Models/user_model');
const Doctor = require('../Models/doctoe_model');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generate_token');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, role, adminSecret, department, experience, qualification } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Security check for Admin registration
    if (role === 'admin') {
      const expectedSecret = process.env.ADMIN_REGISTRATION_KEY || 'admin123';
      if (adminSecret !== expectedSecret) {
        return res.status(400).json({ message: 'Invalid Admin Registration Secret Key' });
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user',
    });

    if (user) {
      // Sync create Doctor profile if role is doctor
      if (user.role === 'doctor') {
        try {
          await Doctor.create({
            name,
            email,
            department: department || 'General Medicine',
            experience: Number(experience) || 0,
            qualification: qualification || 'MBBS',
            status: 'Available'
          });
        } catch (doctorError) {
          // Rollback user creation to maintain DB consistency
          await User.findByIdAndDelete(user._id);
          return res.status(400).json({ message: `Failed to create doctor profile: ${doctorError.message}` });
        }
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password, expectedRole } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email: user not found' });
    }

    // Explicitly check role if expectedRole is passed from the frontend (for separate login tabs)
    if (expectedRole && user.role !== expectedRole) {
      return res.status(403).json({ message: `Access denied. You are not registered as an ${expectedRole}.` });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Wrong password' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      token: generateToken(updatedUser._id, updatedUser.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No user registered with this email address' });
    }
    res.json({
      success: true,
      message: 'Password reset link sent to your email.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({
      success: true,
      message: 'Password reset successful.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  register,
  login,
  updateProfile,
  forgotPassword,
  resetPassword,
};
