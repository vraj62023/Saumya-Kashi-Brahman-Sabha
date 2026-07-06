import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import Devotee from '../models/Devotee.js';
import Event from '../models/Event.js';
import Gallery from '../models/Gallery.js';
import Management from '../models/Management.js';
import Announcement from '../models/Announcement.js';
import TempleInfo from '../models/TempleInfo.js';
import Donation from '../models/Donation.js';

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/uttarkashi_mandir');
    console.log('Connected to MongoDB for seeding...');

    // Clear existing collections
    await Admin.deleteMany({});
    await Event.deleteMany({});
    await Gallery.deleteMany({});
    await Management.deleteMany({});
    await Announcement.deleteMany({});
    await TempleInfo.deleteMany({});
    await Donation.deleteMany({});
    // We do NOT clear Devotee to preserve registrations during tests

    console.log('Cleared existing collections.');

    // 1. Seed Admin
    const admin = new Admin({
      username: 'admin',
      password: 'admin123', // Will be hashed automatically by the pre-save hook
    });
    await admin.save();
    console.log('Seeded Admin User (Username: admin, Password: admin123)');

    // 2. Seed TempleInfo
    await TempleInfo.create({
      name: 'Shri Radha Krishna Mandir, Uttarkashi',
      aartiTimings: {
        morning: '6:00 AM',
        evening: '6:30 PM',
      },
      address: 'Ganga Marg, Near Kashi Vishwanath Temple, Uttarkashi, Uttarakhand 249193',
      mapCoordinatesUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.0436940026244!2d78.44199999999999!3d30.728999999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908ea3fa595e865%3A0xe5068cfbb182f2f!2sKashi%20Vishwanath%20Temple!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
      googlePhotosUrl: 'https://photos.google.com',
      phone: '+91-9876543210',
      email: 'info@uttarkashimandir.org',
    });
    console.log('Seeded Temple Configuration Info.');

    // 3. Seed Donation info
    await Donation.create({
      upiId: 'uttarkashimandir@sbi',
      qrImageUrl: '', // Can be uploaded via Admin Panel (Base64)
      bankName: 'State Bank of India',
      accountNumber: '394857201948',
      ifscCode: 'SBIN0002456',
      accountHolderName: 'Shri Radha Krishna Mandir Mandli Samiti',
      currentYagyaDescription: 'Guru Purnima Special Mahabhandara & Sunderkand Path on 12th July 2026. Join us in making a contribution.',
    });
    console.log('Seeded Donation Banking & QR details.');

    // 4. Seed Announcements
    await Announcement.create([
      { text: '📢 Guru Purnima Mahotsav & Bhandara scheduled on 12th July 2026 starting from 8:00 AM.', isActive: true },
      { text: '🌸 Daily Aarti timings: Mangala Aarti at 6:00 AM and Sandhya Aarti at 6:30 PM.', isActive: true },
      { text: '🔔 Register yourself as a devotee today to get your virtual Devotee Membership card!', isActive: true }
    ]);
    console.log('Seeded Ticker Announcements.');

    // 5. Seed Vaishnav Calendar Events for 2026
    await Event.create([
      // Jan 2026
      { title: 'Pausha Putrada Ekadashi', date: new Date('2026-01-14T00:00:00Z'), type: 'fasting', description: 'Ekadashi fasting for lineage and family protection. Fasting ends next morning.' },
      { title: 'Makar Sankranti', date: new Date('2026-01-15T00:00:00Z'), type: 'festival', description: 'Uttarayan transition of Sun. Ganga Snan in Uttarkashi.' },
      { title: 'Shat-Tila Ekadashi', date: new Date('2026-01-29T00:00:00Z'), type: 'fasting', description: 'Donation and consumption of sesame (til) seeds on this holy day.' },
      
      // Feb 2026
      { title: 'Bhaimi Jaya Ekadashi', date: new Date('2026-02-13T00:00:00Z'), type: 'fasting', description: 'Fasting on Jaya Ekadashi liberates the soul from ghostly entities.' },
      { title: 'Maha Shivratri', date: new Date('2026-02-15T00:00:00Z'), type: 'festival', description: 'Grand prayers at the temple and night long Shiva Puja.' },
      { title: 'Vijaya Ekadashi', date: new Date('2026-02-28T00:00:00Z'), type: 'fasting', description: 'Provides victory over hurdles and difficulties in life.' },

      // Mar 2026
      { title: 'Holi Mahotsav', date: new Date('2026-03-04T00:00:00Z'), type: 'festival', description: 'Festival of colors. Flower Holi in temple courtyard.' },
      { title: 'Amalaki Ekadashi', date: new Date('2026-03-14T00:00:00Z'), type: 'fasting', description: 'Worship of Amla tree and Lord Vishnu.' },
      { title: 'Ram Navami', date: new Date('2026-03-27T00:00:00Z'), type: 'festival', description: 'Appearance day of Lord Ramachandra. Special Shringar and Aarti.' },
      { title: 'Papamochanika Ekadashi', date: new Date('2026-03-29T00:00:00Z'), type: 'fasting', description: 'Liberation from all sins and spiritual advancement.' },

      // Apr 2026
      { title: 'Kamada Ekadashi', date: new Date('2026-04-12T00:00:00Z'), type: 'fasting', description: 'Fulfills all noble desires of the devotee.' },
      { title: 'Varuthini Ekadashi', date: new Date('2026-04-27T00:00:00Z'), type: 'fasting', description: 'Brings immense good fortune and spiritual merits.' },

      // May 2026 (Reflecting user calendar drawing)
      { title: 'Mohini Ekadashi', date: new Date('2026-05-12T00:00:00Z'), type: 'fasting', description: 'Appearance of Lord Mohini. Destroys all illusions and attachment.' },
      { title: 'Apara Ekadashi', date: new Date('2026-05-26T00:00:00Z'), type: 'fasting', description: 'Confers limitless wealth of virtue and peace.' },
      { title: 'Ganga Dussehra', date: new Date('2026-05-27T00:00:00Z'), type: 'festival', description: 'Appearance day of Holy Ganges. River Ganga Aaradhana at Bhagirathi ghat.' },

      // June 2026
      { title: 'Pandava Nirjala Ekadashi', date: new Date('2026-06-11T00:00:00Z'), type: 'fasting', description: 'Complete fast without a drop of water. Equal to fasting on all 24 Ekadashis.' },
      { title: 'Yogini Ekadashi', date: new Date('2026-06-25T00:00:00Z'), type: 'fasting', description: 'Eradicates diseases and cleanses historical karma.' },

      // July 2026
      { title: 'Devashayani Shayana Ekadashi', date: new Date('2026-07-10T00:00:00Z'), type: 'fasting', description: 'Lord Vishnu goes to sleep for four months (Chaturmasya starts).' },
      { title: 'Guru Purnima Yagya', date: new Date('2026-07-12T00:00:00Z'), type: 'festival', description: 'Honoring spiritual masters, Vyasa Puja, and temple community Bhandara.' },
      { title: 'Kamika Ekadashi', date: new Date('2026-07-25T00:00:00Z'), type: 'fasting', description: 'Eradicates sins, grants the virtue of donating cows.' },

      // Aug 2026
      { title: 'Pavitropana Ekadashi', date: new Date('2026-08-08T00:00:00Z'), type: 'fasting', description: 'Offering of sacred threads to deities.' },
      { title: 'Shri Krishna Janmashtami', date: new Date('2026-08-16T00:00:00Z'), type: 'festival', description: 'Grand celebration of Lord Krishnas birth. Abhishek at midnight.' },
      { title: 'Annada Ekadashi', date: new Date('2026-08-23T00:00:00Z'), type: 'fasting', description: 'Removes anxiety and gives purity of heart.' }
    ]);
    console.log('Seeded 2026 Calendar Events & Festivals.');

    // 6. Seed Committee Members
    await Management.create([
      {
        name: 'Swami Satyanand Giri ji',
        role: 'Chief Patron & President',
        description: 'Vedic scholar and spiritual guide. Leading the temple committee since 2012.',
        order: 1,
        contact: '+91-9876543210',
        image: ''
      },
      {
        name: 'Ram Chandra Shastri',
        role: 'Head Priest (Mukhya Pujari)',
        description: 'Conducts daily Puja, Shringar, and Aarti rituals. Specialized in Bhagavat Katha recitation.',
        order: 2,
        contact: '',
        image: ''
      },
      {
        name: 'Vikram Singh Negi',
        role: 'Committee Secretary',
        description: 'Handles day-to-day administrative affairs and visitor logistics.',
        order: 3,
        contact: '+91-9988776655',
        image: ''
      },
      {
        name: 'Mohan Lal Shah',
        role: 'Treasurer',
        description: 'Manages temple accounts, devotee registration databases, and donation funds.',
        order: 4,
        contact: '',
        image: ''
      }
    ]);
    console.log('Seeded Committee Members.');

    console.log('Database Seeding Completed Successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
