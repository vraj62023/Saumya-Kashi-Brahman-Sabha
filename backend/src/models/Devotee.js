import mongoose from 'mongoose';

const devoteeSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please add a full name'],
    trim: true,
  },
  fathersName: {
    type: String,
    required: [true, 'Please add father\'s name'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Please add an address'],
    trim: true,
  },
  avatar: {
    type: String, // Base64 encoded image
    default: '',
  },
  devoteeId: {
    type: String,
    unique: true,
    sparse: true,
  },
  otp: {
    type: String,
  },
  otpExpires: {
    type: Date,
  },
}, {
  timestamps: true,
});

devoteeSchema.pre('validate', async function (next) {
  if (this.isNew && !this.devoteeId) {
    const year = new Date().getFullYear();
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59, 999);
    
    const count = await mongoose.model('Devotee').countDocuments({
      createdAt: { $gte: startOfYear, $lte: endOfYear }
    });
    
    this.devoteeId = `SKBS-${year}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

const Devotee = mongoose.model('Devotee', devoteeSchema);
export default Devotee;
