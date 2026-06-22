const bcrypt = require('bcryptjs');
const User = require('../Models/user_model');
const { generateToken } = require('../utils/generate_token');

exports.registerUser = async (userData) => {

  const { name, email, password, role } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'user'
  });

  const userObj = user.toObject();
  delete userObj.password;

  return userObj;
};

exports.loginUser = async (email, password) => {

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user);

  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

