const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  file: {
    type: String, // Path or URL to the uploaded file
    default: '',
  },
  response: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['pending', 'resolved', 'in-progress'],
    default: 'pending',
  },
}, { timestamps: true });

const Request = mongoose.model('Request', requestSchema, 'Request');

module.exports = Request;
