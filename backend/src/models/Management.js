import mongoose from 'mongoose';

const managementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a member name'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Please add a member role'],
    trim: true,
  },
  image: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
  },
  contact: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

const Management = mongoose.model('Management', managementSchema);
export default Management;
