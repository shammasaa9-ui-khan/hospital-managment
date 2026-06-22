




const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {

      department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    image: {
      type: String,
      trim: true
    }

},
);

module.exports = mongoose.model('Department', departmentSchema);

