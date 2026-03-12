const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true
  },
  addressline1: {
    type: String,
    required: true
  },
  addressline2: {
    type: String
  },
  city: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  pincode: {
    type: String,
    required: true
  }, 
  occupation: {
    type: String,
    required: true
  },
  income: {
    type: Number,
    required: true
  },
  signature: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Student', studentSchema);