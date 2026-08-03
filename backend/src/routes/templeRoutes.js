import express from 'express';
import TempleInfo from '../models/TempleInfo.js';
import Donation from '../models/Donation.js';
import { protect } from '../middleware/auth.js';
import uploadImage from '../config/cloudinary.js';

const router = express.Router();

// @desc    Get temple configuration info
// @route   GET /api/temple/info
// @access  Public
router.get('/info', async (req, res) => {
  try {
    let info = await TempleInfo.findOne({});
    if (!info) {
      // Create a default if none exists
      info = await TempleInfo.create({});
    }
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update temple configuration info
// @route   PUT /api/temple/info
// @access  Private (Admin Only)
router.put('/info', protect, async (req, res) => {
  const { name, aartiTimings, address, mapCoordinatesUrl, googlePhotosUrl, phone, email, aboutPage } = req.body;

  try {
    let info = await TempleInfo.findOne({});
    if (!info) {
      info = new TempleInfo({});
    }

    info.name = name || info.name;
    if (aartiTimings) {
      if (aartiTimings.morning) info.aartiTimings.morning = aartiTimings.morning;
      if (aartiTimings.evening) info.aartiTimings.evening = aartiTimings.evening;
    }
    info.address = address || info.address;
    info.mapCoordinatesUrl = mapCoordinatesUrl || info.mapCoordinatesUrl;
    info.googlePhotosUrl = googlePhotosUrl || info.googlePhotosUrl;
    if (phone !== undefined) info.phone = phone;
    if (email !== undefined) info.email = email;

    if (aboutPage) {
      info.aboutPage = {
        ...info.aboutPage,
        ...aboutPage,

        homePreview: {
          ...info.aboutPage?.homePreview,
          ...aboutPage?.homePreview,
        },
      };
    }

    const updatedInfo = await info.save();
    res.json(updatedInfo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get donation details
// @route   GET /api/temple/donation
// @access  Public
router.get('/donation', async (req, res) => {
  try {
    let donation = await Donation.findOne({});
    if (!donation) {
      donation = await Donation.create({});
    }
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update donation details
// @route   PUT /api/temple/donation
// @access  Private (Admin Only)
router.put('/donation', protect, async (req, res) => {
  const { upiId, qrImageUrl, bankName, accountNumber, ifscCode, accountHolderName, currentYagyaDescription } = req.body;

  try {
    let donation = await Donation.findOne({});
    if (!donation) {
      donation = new Donation({});
    }

    donation.upiId = upiId || donation.upiId;
    if (qrImageUrl !== undefined) {
      donation.qrImageUrl = await uploadImage(qrImageUrl, 'donation');
    }
    donation.bankName = bankName || donation.bankName;
    donation.accountNumber = accountNumber || donation.accountNumber;
    donation.ifscCode = ifscCode || donation.ifscCode;
    donation.accountHolderName = accountHolderName || donation.accountHolderName;
    donation.currentYagyaDescription = currentYagyaDescription !== undefined ? currentYagyaDescription : donation.currentYagyaDescription;

    const updatedDonation = await donation.save();
    res.json(updatedDonation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
