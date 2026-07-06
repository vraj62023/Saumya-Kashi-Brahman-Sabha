import express from 'express';
import Management from '../models/Management.js';
import { protect } from '../middleware/auth.js';
import uploadImage from '../config/cloudinary.js';

const router = express.Router();

// @desc    Get all management team members
// @route   GET /api/management
// @access  Public
router.get('/', async (req, res) => {
  try {
    const members = await Management.find({}).sort({ order: 1, name: 1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create management team member
// @route   POST /api/management
// @access  Private (Admin Only)
router.post('/', protect, async (req, res) => {
  const { name, role, image, description, order, contact } = req.body;

  if (!name || !role) {
    return res.status(400).json({ message: 'Name and Role are required' });
  }

  try {
    const cloudUrl = image ? await uploadImage(image, 'management') : '';

    const member = new Management({
      name,
      role,
      image: cloudUrl,
      description,
      order: order || 0,
      contact: contact || '',
    });

    const savedMember = await member.save();
    res.status(201).json(savedMember);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update management member details
// @route   PUT /api/management/:id
// @access  Private (Admin Only)
router.put('/:id', protect, async (req, res) => {
  const { name, role, image, description, order, contact } = req.body;

  try {
    const member = await Management.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    member.name = name || member.name;
    member.role = role || member.role;
    
    if (image !== undefined) {
      member.image = await uploadImage(image, 'management');
    }
    member.description = description !== undefined ? description : member.description;
    member.order = order !== undefined ? order : member.order;
    member.contact = contact !== undefined ? contact : member.contact;

    const updatedMember = await member.save();
    res.json(updatedMember);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete management member
// @route   DELETE /api/management/:id
// @access  Private (Admin Only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const member = await Management.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    await member.deleteOne();
    res.json({ message: 'Member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
