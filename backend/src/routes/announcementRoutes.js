import express from 'express';
import Announcement from '../models/Announcement.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get active announcements
// @route   GET /api/announcements
// @access  Public
router.get('/', async (req, res) => {
  try {
    const announcements = await Announcement.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all announcements (active and inactive)
// @route   GET /api/announcements/all
// @access  Private (Admin Only)
router.get('/all', protect, async (req, res) => {
  try {
    const announcements = await Announcement.find({}).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Private (Admin Only)
router.post('/', protect, async (req, res) => {
  const { text, isActive } = req.body;

  if (!text) {
    return res.status(400).json({ message: 'Announcement text is required' });
  }

  try {
    const announcement = new Announcement({
      text,
      isActive: isActive !== undefined ? isActive : true,
    });

    const savedAnnouncement = await announcement.save();
    res.status(201).json(savedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update/Toggle announcement status
// @route   PUT /api/announcements/:id
// @access  Private (Admin Only)
router.put('/:id', protect, async (req, res) => {
  const { text, isActive } = req.body;

  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    if (text !== undefined) announcement.text = text;
    if (isActive !== undefined) announcement.isActive = isActive;

    const updatedAnnouncement = await announcement.save();
    res.json(updatedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private (Admin Only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    await announcement.deleteOne();
    res.json({ message: 'Announcement removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
