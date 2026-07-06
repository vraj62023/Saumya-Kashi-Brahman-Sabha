import express from 'express';
import Event from '../models/Event.js';
import { protect } from '../middleware/auth.js';
import uploadImage from '../config/cloudinary.js';

const router = express.Router();

// @desc    Get all events
// @route   GET /api/events
// @access  Public
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({}).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get events by month and year
// @route   GET /api/events/month/:year/:month
// @access  Public
router.get('/month/:year/:month', async (req, res) => {
  const { year, month } = req.params;
  const startOf = new Date(year, month - 1, 1);
  const endOf = new Date(year, month, 0, 23, 59, 59, 999);

  try {
    const events = await Event.find({
      date: {
        $gte: startOf,
        $lte: endOf,
      },
    }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create new event
// @route   POST /api/events
// @access  Private (Admin Only)
router.post('/', protect, async (req, res) => {
  const { title, date, type, description, image } = req.body;

  if (!title || !date || !type) {
    return res.status(400).json({ message: 'Title, Date, and Type are required' });
  }

  try {
    const cloudImageUrl = image ? await uploadImage(image, 'events') : '';

    const event = new Event({
      title,
      date,
      type,
      description,
      image: cloudImageUrl,
    });

    const savedEvent = await event.save();
    res.status(201).json(savedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private (Admin Only)
router.put('/:id', protect, async (req, res) => {
  const { title, date, type, description, image } = req.body;

  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    event.title = title || event.title;
    event.date = date || event.date;
    event.type = type || event.type;
    event.description = description !== undefined ? description : event.description;
    
    if (image !== undefined) {
      event.image = await uploadImage(image, 'events');
    }

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private (Admin Only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await event.deleteOne();
    res.json({ message: 'Event removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
