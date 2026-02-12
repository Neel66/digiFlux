const mongoose = require('mongoose');
const ROLES = require('../constants/roles');
const {STATUS}=require('../constants/status');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: [ROLES.USER, ROLES.ADMIN],
    default: ROLES.USER,
  },
  status: {
    type: String,
    enum: [STATUS.ACTIVE, STATUS.INACTIVE],
    default: STATUS.ACTIVE,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
