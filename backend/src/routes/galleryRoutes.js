import express from 'express';
import Gallery from '../models/Gallery.js';
import { protect } from '../middleware/auth.js';
import uploadImage from '../config/cloudinary.js';

const router = express.Router();

// @desc    Get all gallery photos
// @route   GET /api/gallery
// @access  Public
router.get('/', async (req, res) => {
  try {
    const photos = await Gallery.find({}).sort({ createdAt: -1 });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Add featured photo
// @route   POST /api/gallery
// @access  Private (Admin Only)
router.post('/', protect, async (req, res) => {
  const { imageUrl, description, isFeatured } = req.body;

  if (!imageUrl) {
    return res.status(400).json({ message: 'Image URL/Base64 is required' });
  }

  try {
    const cloudUrl = await uploadImage(imageUrl, 'gallery');

    const photo = new Gallery({
      imageUrl: cloudUrl,
      description,
      isFeatured: isFeatured || false,
    });

    const savedPhoto = await photo.save();
    res.status(201).json(savedPhoto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete gallery photo
// @route   DELETE /api/gallery/:id
// @access  Private (Admin Only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const photo = await Gallery.findById(req.params.id);

    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    await photo.deleteOne();
    res.json({ message: 'Photo removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
