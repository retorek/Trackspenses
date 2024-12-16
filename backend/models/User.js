const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
      enum : ['user','admin'],
      default: 'user'
  },
  balance: {
    type: Number,
    default: 0,
  },
  suggestions: [
    {
      type: String, // Suggestions can be simple strings, or more complex objects later
    },
  ],
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

const User = mongoose.model('User', userSchema, 'User');

module.exports = User;
