




const mongoose = require('mongoose');

const DoctotSchema = new mongoose.Schema(
  {


    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true
    },

    specialization: {
      type: String,
      required: [false, 'Specialization is optional'],
      trim: true
    },

    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true
    },

    experience: {
      type: Number,
      required: [true, 'Experience is required'],
      min: [0, 'Experience cannot be negative']
    },

    phone: {
      type: String,
      required: [false, 'Phone number is optional'],
      match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
    },
status: {
  type: String,
  enum: ['Available', 'Unavailable'],
  default: 'Available',
  required: true
},

image: {
  type: String,
  required: [false, 'Image URL is optional'],
  trim: true
},

qualification: {
  type: String,
  required: [true, 'Qualification is required'],
  trim: true
}


  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Doctor', DoctotSchema);

