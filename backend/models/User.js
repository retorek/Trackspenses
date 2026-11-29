const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true, // "A@x.com" and "a@x.com" are the same account
    trim: true,
  },
  password: {
    type: String,
    required: true,
    select: false, // never returned by queries unless asked with .select('+password')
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
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

const User = mongoose.model('User', userSchema, 'User');

module.exports = User;
