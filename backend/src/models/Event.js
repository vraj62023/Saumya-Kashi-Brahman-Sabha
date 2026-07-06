import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add an event title'],
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Please add a date'],
  },
  type: {
    type: String,
    required: [true, 'Please add a type'],
    enum: ['festival', 'fasting', 'special_puja'],
    default: 'festival',
  },
  description: {
    type: String,
    default: '',
  },
  image: {
    type: String, // Base64 encoded or default asset name
    default: '',
  },
}, {
  timestamps: true,
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
