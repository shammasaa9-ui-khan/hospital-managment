const mongoose = require('mongoose');

const paragraphSchema = new mongoose.Schema({

  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true
  },

  title: {
    type: String,
    required: [true, 'title is required'],
    trim: true
  },

  paragraph: {
    type: String,
    required: [true, 'paragraph is required'],
    trim: true
  },

  title1: {
    type: String,
    required: [true, 'title1 is required'],
    trim: true
  },

  paragraph1: {
    type: String,
    required: [true, 'paragraph1 is required'],
    trim: true
  },

  maintitle: {
    type: String,
    required: [true, 'maintitle is required'],
    trim: true
  },

  subtitle: {
    type: String,
    required: [true, 'subtitle is required'],
    trim: true
  },

  paragraph2: {   // 👈 changed name
    type: String,
    required: [true, 'paragraph2 is required'],
    trim: true
  }

});

module.exports = mongoose.model('Paragraph', paragraphSchema);
