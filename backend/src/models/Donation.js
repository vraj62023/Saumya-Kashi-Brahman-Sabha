import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  upiId: {
    type: String,
    required: true,
    default: 'mandir@upi',
  },
  qrImageUrl: {
    type: String,
    default: '',
  },
  bankName: {
    type: String,
    default: 'State Bank of India',
  },
  accountNumber: {
    type: String,
    default: '12345678901',
  },
  ifscCode: {
    type: String,
    default: 'SBIN0001234',
  },
  accountHolderName: {
    type: String,
    default: 'Shri Radha Krishna Mandir Samiti',
  },
  currentYagyaDescription: {
    type: String,
    default: 'Guru Purnima Special Bhandara and Mahayagya on 12th July 2026.',
  },
}, {
  timestamps: true,
});

const Donation = mongoose.model('Donation', donationSchema);
export default Donation;
