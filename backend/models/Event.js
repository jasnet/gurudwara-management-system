const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Kirtan', 'Langar', 'Seva', 'Festival', 'Educational', 'Other'],
    default: 'Other'
  },
  organizer: {
    type: String,
    required: true
  },
  maxParticipants: {
    type: Number,
    default: 0
  },
  registeredParticipants: [{
    name: String,
    email: String,
    phone: String,
    registrationDate: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  imageUrl: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', EventSchema);
