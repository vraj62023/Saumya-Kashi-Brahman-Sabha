import express from 'express';
import Devotee from '../models/Devotee.js';
import { protect } from '../middleware/auth.js';
import uploadImage from '../config/cloudinary.js';

const router = express.Router();

// @desc    Register Devotee Profile (Unique by phone number, generates Serial ID)
// @route   POST /api/devotees
// @access  Public
router.post('/', async (req, res) => {
  const { fullName, fathersName, phone, email, address, avatar } = req.body;

  if (!fullName || !fathersName || !phone || !address) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }

  try {
    // Prevent duplicate registrations by phone number
    const existingDevotee = await Devotee.findOne({ phone });
    if (existingDevotee) {
      return res.status(400).json({ 
        message: 'This phone number is already registered. Please retrieve or update your card using OTP verification.' 
      });
    }

    const cloudAvatarUrl = avatar ? await uploadImage(avatar, 'devotees') : '';

    // Create new devotee record (pre-validation hook handles Devotee ID generation)
    const newDevotee = new Devotee({
      fullName,
      fathersName,
      phone,
      email,
      address,
      avatar: cloudAvatarUrl,
    });

    const savedDevotee = await newDevotee.save();
    res.status(201).json(savedDevotee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Send Simulated OTP for Card Retrieval
// @route   POST /api/devotees/send-otp
// @access  Public
router.post('/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    const devotee = await Devotee.findOne({ phone });
    if (!devotee) {
      return res.status(404).json({ message: 'No devotee registered with this phone number.' });
    }

    // Generate random 6-digit OTP code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    devotee.otp = otp;
    devotee.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
    await devotee.save();

    console.log(`[OTP-GATEWAY MOCK] Sent to ${phone}: OTP is ${otp}`);

    res.json({ 
      message: 'OTP sent successfully (Simulated)', 
      mockOtp: otp 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Verify OTP and Retrieve Profile details
// @route   POST /api/devotees/verify-otp
// @access  Public
router.post('/verify-otp', async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ message: 'Phone and OTP are required' });
  }

  try {
    const devotee = await Devotee.findOne({ phone });
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee not found.' });
    }

    if (!devotee.otp || devotee.otp !== otp || new Date() > devotee.otpExpires) {
      return res.status(400).json({ message: 'Invalid or expired OTP. Please try again.' });
    }

    // Clear OTP fields upon success
    devotee.otp = undefined;
    devotee.otpExpires = undefined;
    await devotee.save();

    res.json({
      message: 'OTP verified successfully',
      devotee
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update Devotee Profile (Non-critical fields only)
// @route   PUT /api/devotees/:id
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const devotee = await Devotee.findById(req.params.id);
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee not found' });
    }

    // Only allow editing non-critical fields
    devotee.address = req.body.address || devotee.address;
    devotee.email = req.body.email !== undefined ? req.body.email : devotee.email;
    if (req.body.avatar) {
      devotee.avatar = await uploadImage(req.body.avatar, 'devotees');
    }

    const updatedDevotee = await devotee.save();
    res.json(updatedDevotee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Public verification endpoint to authenticate ID Card authenticity
// @route   GET /api/devotees/verify/:devoteeId
// @access  Public
router.get('/verify/:devoteeId', async (req, res) => {
  try {
    const devotee = await Devotee.findOne({ devoteeId: req.params.devoteeId });
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee Card not found. This identity is not authenticated.' });
    }

    // Return a secure subset of data (exclude phone and private fields)
    res.json({
      fullName: devotee.fullName,
      fathersName: devotee.fathersName,
      devoteeId: devotee.devoteeId,
      address: devotee.address,
      avatar: devotee.avatar,
      createdAt: devotee.createdAt,
      status: 'Active / Verified'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all Devotees
// @route   GET /api/devotees
// @access  Private (Admin Only)
router.get('/', protect, async (req, res) => {
  try {
    const devotees = await Devotee.find({}).sort({ createdAt: -1 });
    res.json(devotees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
